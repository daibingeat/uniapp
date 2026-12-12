'use strict'

/**
 * 练习记录（练习/跟练时长统计）
 *
 * 数据表：practice_logs
 *   字段：owner   同步码（8 位，客户端生成并持久化），记录按它隔离
 *        rid     客户端生成的记录唯一 id（用于断网重传去重）
 *        type    'timer' 坐着计时 / 'audio' 跟练音频 / 'micro' 生活里的微练习
 *        start   开始时间戳（毫秒）
 *        dur     实际进行时长（毫秒，暂停不计、跨零点已拆分）
 *        date    归属日期 YYYY-MM-DD（按 start 所在自然日）
 *        client  来源端 'mp' 小程序 / 'app' App（仅诊断用）
 *        mood    段后自评 0–10（整数，未评为 null）
 *        pre     本轮进坐前自评 0–10（跟练为 null）
 *        scene   生活场景 key（micro 用，如 commute/work/meal）
 *        recall  这一次觉察到走神并回来的次数
 *        sense   觉察通道 see/hear/body
 *        note    一句话觉察（最多 60 字）
 *
 * 客户端策略：本地存储先行写入，云端尽力同步（本函数 add 按 rid 去重），
 * 查询时云端+本地按 rid 合并，任何一端断网都能出完整数据。
 *
 * 归属：add/query/mood 都要求带 owner，未带一律拒绝，避免串号；
 *      claim 用 rid 作凭据，把旧版无归属记录或换码后的本机记录认领到当前码。
 *
 * 使用前需在 uniCloud web 控制台创建 practice_logs 集合（无需 schema 权限，
 * 云函数走管理端权限）。
 */

const COLLECTION = 'practice_logs'

/** 同步码：8 位大写字母/数字 */
function ownerOf(v) {
  const s = String(v == null ? '' : v)
    .toUpperCase()
    .replace(/[^0-9A-Z]/g, '')
  return /^[0-9A-Z]{8}$/.test(s) ? s : ''
}

function ts(n) {
  const v = Number(n)
  return Number.isFinite(v) ? v : 0
}

/** 自评分数：0–10 整数，非法/空返回 null */
function score(n) {
  if (n === null || n === undefined || n === '') return null
  const v = Math.round(Number(n))
  if (!Number.isFinite(v)) return null
  return Math.max(0, Math.min(10, v))
}

/** 出库时把历史/空值统一成 null */
function outScore(n) {
  const v = score(n)
  return v === null ? null : v
}

/** 生活场景：内置 key（小写字母/数字/下划线），或 c: 前缀的自定义场景名（最多 8 字） */
function sceneOf(v) {
  const s = String(v == null ? '' : v).trim()
  if (!s) return ''
  if (s.indexOf('c:') === 0) {
    const name = Array.from(s.slice(2).replace(/\s+/g, '')).slice(0, 8).join('')
    return name ? 'c:' + name : ''
  }
  const k = s.toLowerCase()
  return /^[a-z0-9_-]{1,16}$/.test(k) ? k : ''
}

/** 回来次数：0–999 整数 */
function recallOf(v) {
  const n = Math.round(Number(v))
  if (!Number.isFinite(n) || n <= 0) return 0
  return Math.min(999, n)
}

/** 觉察通道 */
function senseOf(v) {
  return v === 'see' || v === 'hear' || v === 'body' ? v : ''
}

/** 一句话觉察：压缩空白，最多 60 字 */
function noteOf(v) {
  return String(v == null ? '' : v)
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 60)
}

exports.main = async (event = {}) => {
  const action = event.action || 'query'
  const owner = ownerOf(event.owner)

  let db = null
  try {
    db = uniCloud.database()
  } catch (e) {
    console.error('[practice-log] get database failed', e)
  }
  if (!db) {
    return { errCode: 'practice-db-unavailable', errMsg: '数据库不可用' }
  }

  const col = db.collection(COLLECTION)
  const $ = db.command

  // 未带同步码：不写不读，避免旧版客户端把不同人的数据混在一起
  if (!owner) {
    return { errCode: 'practice-no-owner', errMsg: '缺少同步码，请升级到最新版本' }
  }

  /* ---- 新增（批量，按 rid 去重，幂等可重试） ---- */
  if (action === 'add') {
    const logs = Array.isArray(event.logs) ? event.logs : []
    const valid = logs
      .filter(
        (l) =>
          l &&
          l.rid &&
          (l.type === 'timer' || l.type === 'audio' || l.type === 'micro') &&
          ts(l.start) > 0 &&
          // micro 允许时长为 0（「记一下」快记：只留此刻状态），其余类型仍要求 ≥10 秒
          (l.type === 'micro' ? ts(l.dur) >= 0 : ts(l.dur) >= 10000)
      )
      .map((l) => ({
        owner,
        rid: String(l.rid),
        type: l.type,
        start: ts(l.start),
        dur: ts(l.dur),
        date: l.date || '',
        client: l.client || '',
        mood: score(l.mood),
        pre: score(l.pre),
        scene: sceneOf(l.scene),
        recall: recallOf(l.recall),
        sense: senseOf(l.sense),
        note: noteOf(l.note),
        quick: l.quick ? 1 : 0,
        createTime: Date.now(),
      }))
    if (!valid.length) return { errCode: 0, errMsg: 'nothing to add', added: 0 }

    // 已存在的 rid 不再重复写（断网期间本地重传同一批也不怕）；按 owner 收窄
    let existRids = []
    try {
      const res = await col
        .where({ owner, rid: $.in(valid.map((l) => l.rid)) })
        .limit(500)
        .get()
      existRids = ((res && res.data) || []).map((d) => d.rid)
    } catch (e) {
      // 集合还没建时 in 查询会失败：直接尝试写入，让错误信息更明确
      existRids = []
    }

    const fresh = valid.filter((l) => existRids.indexOf(l.rid) < 0)
    for (const l of fresh) {
      try {
        await col.add(l)
      } catch (e) {
        console.error('[practice-log] add failed', l.rid, e)
        return {
          errCode: 'practice-add-failed',
          errMsg:
            (e && (e.errMsg || e.message)) ||
            '写入失败，请先在控制台新建 practice_logs 集合',
        }
      }
    }
    return { errCode: 0, errMsg: 'ok', added: fresh.length, skipped: existRids.length }
  }

  /* ---- 回填自评（记录先上云、用户后打分，按 rid 逐条更新） ---- */
  if (action === 'mood') {
    const items = Array.isArray(event.items) ? event.items : []
    const valid = items.filter((it) => it && it.rid && score(it.mood) !== null)
    if (!valid.length) return { errCode: 0, errMsg: 'nothing to update', updated: 0 }

    let updated = 0
    for (const it of valid) {
      try {
        const res = await col
          .where({ owner, rid: String(it.rid) })
          .update({ mood: score(it.mood) })
        updated += (res && res.updated) || 0
      } catch (e) {
        console.error('[practice-log] mood update failed', it.rid, e)
        return {
          errCode: 'practice-mood-failed',
          errMsg: (e && (e.errMsg || e.message)) || '自评写入失败',
        }
      }
    }
    return { errCode: 0, errMsg: 'ok', updated }
  }

  /* ---- 修正：改一句话/场景/通道/回来次数/安定度（只动本同步码的记录） ---- */
  if (action === 'patch') {
    const items = Array.isArray(event.items) ? event.items.slice(0, 200) : []
    let updated = 0
    for (const it of items) {
      if (!it || !it.rid) continue
      const doc = {
        note: noteOf(it.note),
        scene: sceneOf(it.scene),
        sense: senseOf(it.sense),
        recall: recallOf(it.recall),
      }
      if ('mood' in it) doc.mood = score(it.mood)
      try {
        const res = await col.where({ owner, rid: String(it.rid) }).update(doc)
        updated += (res && res.updated) || 0
      } catch (e) {
        console.error('[practice-log] patch failed', it.rid, e)
        return {
          errCode: 'practice-patch-failed',
          errMsg: (e && (e.errMsg || e.message)) || '修改失败',
        }
      }
    }
    return { errCode: 0, errMsg: 'ok', updated }
  }

  /* ---- 删除：按 rid 物理删除，只允许删本同步码的记录 ---- */
  if (action === 'del') {
    const rids = (Array.isArray(event.rids) ? event.rids : [])
      .map((r) => String(r || ''))
      .filter(Boolean)
      .slice(0, 500)
    if (!rids.length) return { errCode: 0, errMsg: 'nothing to delete', deleted: 0 }
    try {
      const res = await col.where({ owner, rid: $.in(rids) }).remove()
      return { errCode: 0, errMsg: 'ok', deleted: (res && res.deleted) || 0 }
    } catch (e) {
      console.error('[practice-log] delete failed', e)
      return {
        errCode: 'practice-del-failed',
        errMsg: (e && (e.errMsg || e.message)) || '删除失败',
      }
    }
  }

  /* ---- 认领：把本机记录（以 rid 为凭据）归到当前同步码 ---- */
  if (action === 'claim') {
    const rids = (Array.isArray(event.rids) ? event.rids : [])
      .map((r) => String(r || ''))
      .filter(Boolean)
      .slice(0, 500)
    if (!rids.length) return { errCode: 0, errMsg: 'nothing to claim', updated: 0 }

    try {
      const res = await col.where({ rid: $.in(rids) }).update({ owner })
      return { errCode: 0, errMsg: 'ok', updated: (res && res.updated) || 0 }
    } catch (e) {
      console.error('[practice-log] claim failed', e)
      return {
        errCode: 'practice-claim-failed',
        errMsg: (e && (e.errMsg || e.message)) || '历史记录认领失败',
      }
    }
  }

  /* ---- 查询时间范围内的记录（只返回本同步码的数据，支持分页） ---- */
  const from = ts(event.from) || 0
  const to = ts(event.to) || Date.now() + 86400000
  // 旧客户端不传 limit/offset，保持一次取 2000 的旧行为；新客户端分页每页 500
  const paging = event.limit !== undefined || event.offset !== undefined
  const limit = paging ? Math.min(500, Math.max(1, ts(event.limit) || 500)) : 2000
  const offset = paging ? Math.max(0, ts(event.offset) || 0) : 0
  try {
    const res = await col
      .where({ owner, start: $.gte(from).and($.lte(to)) })
      .orderBy('start', 'asc')
      .skip(offset)
      .limit(limit)
      .get()
    const list = ((res && res.data) || []).map((d) => ({
      rid: d.rid,
      type: d.type,
      start: d.start,
      dur: d.dur,
      mood: outScore(d.mood),
      pre: outScore(d.pre),
      scene: sceneOf(d.scene),
      recall: recallOf(d.recall),
      sense: senseOf(d.sense),
      note: noteOf(d.note),
      quick: d.quick ? 1 : 0,
    }))
    return { errCode: 0, errMsg: 'ok', count: list.length, offset, limit, list }
  } catch (e) {
    console.error('[practice-log] query failed', e)
    return {
      errCode: 'practice-query-failed',
      errMsg: (e && (e.errMsg || e.message)) || '查询失败',
    }
  }
}
