/**
 * 练习/跟练时长记录（统计分析的数据源）
 *
 * 记录口径（与用户确认）：
 * - 练习（timer）：每段倒计时走满才记录，暂停期间不计；
 * - 跟练（audio）：按实际播放墙钟时长累计，暂停不计，切歌/退出时结算；
 * - 跨零点的练习按实际时间拆分到两个自然日；
 * - 数据存 uniCloud（practice_logs 集合，practice-log 云函数按 rid 去重幂等写入），
 *   本地 uni.storage 先行落盘、云端尽力同步，断网不断录、联网补传。
 * - 每条记录带「同步码」归属（common/identity.js），云端按同步码隔离，
 *   不同用户互不可见；同一同步码的双端设备共用一份数据。
 *
 * 存储结构（key: zn-practice-logs）：
 *   [{ rid, type, start(ms), dur(ms), mood, pre, scene, recall, sense, note,
 *      synced: 0|1, moodSynced: 0|1 }]
 *   写入时已按自然日拆分，单条记录不会跨零点。
 *
 * 类型（type）：
 *   timer 坐着计时 / audio 跟练音频 / micro 生活里的微练习（三口气 / 快记）
 *   micro 额外带 scene（生活场景）、recall（回来次数）、sense/note（一句话觉察）；
 *   quick=1 表示「记一下」快记：没有时长，只留此刻的状态与一句话。
 *   scene 支持两类：内置 key（通勤/工位…）与 c: 前缀的自定义场景名（最多 8 字）。
 *
 * 自评（0–10 安定度）：
 *   mood 本次/本段结束后的自评；pre 本轮进坐前的自评（跟练为空）。
 *   打分发生在记录写入之后，因此用 patchLogMood 回填，并单独补传云端。
 */

import { getSyncCode } from './identity.js'

const STORAGE_KEY = 'zn-practice-logs'
const LIVE_KEY = 'zn-live-session'
const CLAIM_KEY = 'zn-claim-code'
const MIN_LOG_MS = 10 * 1000 // 低于 10 秒的碎片不记录
/** 本地缓存上限：超出后保留未同步的 + 最近的，其余以云端为准 */
const MAX_LOCAL = 1200
const CLOUD_FN = 'practice-log'

/* ---------- 基础工具 ---------- */

function pad(n) {
  return n < 10 ? '0' + n : String(n)
}

/** 本地时区的 YYYY-MM-DD */
export function dateKey(ms) {
  const d = new Date(ms)
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())
}

/** 某时刻所在自然日的 0 点时间戳 */
export function startOfDay(ms) {
  const d = new Date(ms)
  d.setHours(0, 0, 0, 0)
  return d.getTime()
}

/** 低于记录门槛或时长非法的判空；快记（micro）允许时长为 0 */
function valid(type, startMs, durMs) {
  const d = Number(durMs)
  if (!Number.isFinite(d) || d < 0 || d > 4 * 3600000) return false
  if (!(Number(startMs) > 0)) return false
  if (type === 'timer' || type === 'audio') return d >= MIN_LOG_MS
  return type === 'micro'
}

/** 自评分数归一：0–10 整数；空值/非法返回 null */
function normScore(v) {
  if (v === null || v === undefined || v === '') return null
  const n = Math.round(Number(v))
  if (!Number.isFinite(n)) return null
  return Math.max(0, Math.min(10, n))
}

/** 生活场景：内置 key（小写字母/数字/下划线），或 c: 前缀的自定义场景名（最多 8 字） */
function normScene(v) {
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
function normRecall(v) {
  const n = Math.round(Number(v))
  if (!Number.isFinite(n) || n <= 0) return 0
  return Math.min(999, n)
}

/** 觉察通道：看见 / 听见 / 身体 */
function normSense(v) {
  const s = String(v == null ? '' : v)
  return s === 'see' || s === 'hear' || s === 'body' ? s : ''
}

/** 一句话觉察：去掉首尾空白，最多 60 字 */
function normNote(v) {
  return String(v == null ? '' : v)
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 60)
}

function makeRid(type, start, dur) {
  return (
    type +
    '-' +
    start +
    '-' +
    dur +
    '-' +
    Math.random().toString(36).slice(2, 8)
  )
}

/** 记录内容指纹：用来判断「改过的字段是否已经随某一批 add 上了云」 */
function sigOf(l) {
  return [
    l.note || '',
    l.scene || '',
    l.sense || '',
    l.recall || 0,
    l.mood == null ? '' : l.mood,
  ].join('|')
}

function clientId() {
  // #ifdef APP-PLUS
  return 'app'
  // #endif
  // #ifndef APP-PLUS
  return 'mp'
  // #endif
}

/* ---------- 本地存储 ---------- */

function readLocal() {
  try {
    const raw = uni.getStorageSync(STORAGE_KEY)
    return Array.isArray(raw) ? raw : []
  } catch (e) {
    return []
  }
}

function writeLocal(list) {
  let out = list
  if (out.length > MAX_LOCAL) {
    // 未同步的一条都不能丢；其余按时间倒序保留最近的，更早的以云端为准
    const pending = out.filter((l) => !l.synced)
    const rest = out
      .filter((l) => l.synced)
      .sort((a, b) => b.start - a.start)
      .slice(0, Math.max(0, MAX_LOCAL - pending.length))
    out = pending.concat(rest).sort((a, b) => a.start - b.start)
  }
  try {
    uni.setStorageSync(STORAGE_KEY, out)
  } catch (e) {
    console.warn('[practice] local save failed', e)
  }
}

/* ---------- 云端同步 ---------- */

function callCloud(data, ok, fail) {
  if (typeof uniCloud === 'undefined' || !uniCloud.callFunction) {
    fail && fail('uniCloud unavailable')
    return
  }
  let task = null
  try {
    task = uniCloud.callFunction({ name: CLOUD_FN, data })
  } catch (e) {
    fail && fail((e && e.message) || 'callFunction threw')
    return
  }
  Promise.resolve(task)
    .then((res) => {
      const r = res && res.result
      if (r && r.errCode === 0) ok && ok(r)
      else fail && fail((r && r.errMsg) || 'errCode != 0')
    })
    .catch((e) => {
      fail && fail((e && (e.errMsg || e.message)) || 'cloud call failed')
    })
}

/** 把本地未同步的记录补传云端（幂等：rid 去重，重传不会写重） */
export function syncPending() {
  const all = readLocal()
  const pending = all.filter((l) => !l.synced)
  if (!pending.length) return
  callCloud(
    {
      action: 'add',
      owner: getSyncCode(),
      client: clientId(),
      logs: pending.map((l) => ({
        rid: l.rid,
        type: l.type,
        start: l.start,
        dur: l.dur,
        date: dateKey(l.start),
        mood: l.mood === undefined ? null : l.mood,
        pre: l.pre === undefined ? null : l.pre,
        scene: l.scene || '',
        recall: l.recall || 0,
        sense: l.sense || '',
        note: l.note || '',
      })),
    },
    (r) => {
      // 云端只收下本批的一部分（例如旧版云函数还不认 micro 类型），
      // 说明有记录被静默丢弃：此时翻 synced 就再也补不回来了，宁可下次重试
      const ack = Number((r && r.added) || 0) + Number((r && r.skipped) || 0)
      if (ack < pending.length) {
        console.log('[practice] add partially accepted:', ack, '/', pending.length, 'will retry')
        return
      }
      // 成功后只翻标记，不动数据本身
      const cur = readLocal()
      const ids = {}
      const sent = {}
      pending.forEach((l) => {
        ids[l.rid] = true
        sent[l.rid] = { mood: l.mood == null ? null : l.mood, sig: sigOf(l) }
      })
      let changed = false
      cur.forEach((l) => {
        if (!ids[l.rid]) return
        if (!l.synced) {
          l.synced = 1
          changed = true
        }
        // 上云时带的分数与现在一致才算分数也同步了；
        // 若打分发生在这批 add 途中，留 moodSynced=0 交给 syncMoods 补传
        const curMood = l.mood == null ? null : l.mood
        if (l.moodSynced === 0 && curMood === sent[l.rid].mood) {
          l.moodSynced = 1
          changed = true
        }
        // 改过但改动就发生在这批 add 途中时，留下的差异交给 syncDirty 补传
        if (l.patchDirty === 1 && sigOf(l) === sent[l.rid].sig) {
          l.patchDirty = 0
          changed = true
        }
      })
      if (changed) writeLocal(cur)
    },
    (msg) => {
      console.log('[practice] sync pending deferred:', msg)
    }
  )
}

/**
 * 补传「已上云记录的后来打分」。
 * 打分晚于记录写入，所以不能靠 add 重传，必须单独 update。
 */
export function syncMoods() {
  const all = readLocal()
  const pending = all.filter((l) => l.synced && l.moodSynced === 0 && l.mood != null)
  if (!pending.length) return
  callCloud(
    {
      action: 'mood',
      owner: getSyncCode(),
      items: pending.map((l) => ({ rid: l.rid, mood: l.mood })),
    },
    (r) => {
      // 旧版云函数没有 mood 动作时，未知 action 会落到 query 分支并返回成功，
      // 只有拿到 updated 才算真正写进去；数量不足也要留着重试
      if (!r || typeof r.updated !== 'number') {
        console.log('[practice] mood not handled by cloud, will retry')
        return
      }
      if (r.updated < pending.length) {
        console.log('[practice] mood partially updated:', r.updated, '/', pending.length, 'will retry')
        return
      }
      const cur = readLocal()
      const ids = {}
      pending.forEach((l) => (ids[l.rid] = true))
      let changed = false
      cur.forEach((l) => {
        if (ids[l.rid] && l.moodSynced === 0) {
          l.moodSynced = 1
          changed = true
        }
      })
      if (changed) writeLocal(cur)
    },
    (msg) => {
      console.log('[practice] sync moods deferred:', msg)
    }
  )
}

/**
 * 把本机历史记录认领到当前同步码。
 *
 * 用在两处：
 * 1. 升级到带归属的版本后，把云端「没有归属」的旧记录收编；
 * 2. 绑定新的同步码后，把本机记录并入那份数据（双端合并）。
 * 以 rid 为凭据，只动本机确实记录过的那些条，不会碰到别人的数据。
 * @param {boolean} [force] 忽略「本码已认领过」的标记，强制再跑一次
 */
export function claimHistory(force) {
  const owner = getSyncCode()
  let done = ''
  try {
    done = uni.getStorageSync(CLAIM_KEY)
  } catch (e) {}
  if (!force && done === owner) return

  const rids = readLocal()
    .filter((l) => l.synced && l.rid)
    .map((l) => l.rid)
  if (!rids.length) {
    try {
      uni.setStorageSync(CLAIM_KEY, owner)
    } catch (e) {}
    return
  }

  const CHUNK = 500
  const queue = rids
  let offset = 0
  const markDone = () => {
    try {
      uni.setStorageSync(CLAIM_KEY, owner)
    } catch (e) {}
  }
  const step = () => {
    const chunk = queue.slice(offset, offset + CHUNK)
    if (!chunk.length) {
      markDone()
      return
    }
    offset += chunk.length
    callCloud(
      { action: 'claim', owner, rids: chunk },
      (r) => {
        // 旧版云函数没有 claim 动作，会落到 query 分支「假成功」；
        // 只有拿到 updated 字段才算真正认领，否则不标记，下次启动重试
        if (!r || typeof r.updated !== 'number') {
          console.log('[practice] claim not handled by cloud, will retry')
          return
        }
        step()
      },
      (msg) => {
        console.log('[practice] claim deferred:', msg)
      }
    )
  }
  step()
}

/* ---------- 对外 API ---------- */

/** 本地缓存的记录（不做云端请求，用于“今天回来几次”这类即时展示） */
export function localSince(fromMs) {
  const from = Number(fromMs) || 0
  return readLocal().filter((l) => l.start >= from)
}

/**
 * 记录一次练习/跟练。
 * @param {string} type  'timer' | 'audio'
 * @param {number} startMs 开始时间戳
 * @param {number} durMs  实际进行时长（毫秒）
 * @param {{mood?:number, pre?:number}} [extra] 自评（0–10），跟练的 pre 一般为空
 * @returns {string[]} 本次写入的记录 rid（跨零点会拆成多条，打分回填时用）
 */
export function addPractice(type, startMs, durMs, extra) {
  if (!valid(type, startMs, durMs)) return []
  const mood = normScore(extra && extra.mood)
  const pre = normScore(extra && extra.pre)
  const scene = normScene(extra && extra.scene)
  const recall = normRecall(extra && extra.recall)
  const sense = normSense(extra && extra.sense)
  const note = normNote(extra && extra.note)
  const quick = extra && extra.quick ? 1 : 0
  const pieces = []
  let s = Number(startMs)
  let left = Number(durMs) || 0
  if (left <= 0) {
    // 「记一下」快记：没有时长，只留一个时间点与当时的状态
    pieces.push({ start: s, dur: 0 })
  } else {
    // 跨零点的练习按实际时间拆到两个自然日
    while (left > 0) {
      const nextDay = startOfDay(s) + 86400000
      const seg = Math.min(left, nextDay - s)
      if (seg > 0) pieces.push({ start: s, dur: seg })
      s += seg
      left -= seg
    }
  }
  if (!pieces.length) return []

  const all = readLocal()
  const rids = []
  pieces.forEach((p) => {
    const rid = makeRid(type, p.start, p.dur)
    rids.push(rid)
    all.push({
      rid,
      type,
      start: p.start,
      dur: p.dur,
      mood,
      pre,
      scene,
      recall,
      sense,
      note,
      quick,
      synced: 0,
      // 打分随本次 add 一起上云，无需再单独补传
      moodSynced: mood == null ? 1 : 0,
    })
  })
  writeLocal(all)
  syncPending()
  return rids
}

/**
 * 回填自评分数（0–10）。记录已写入后才打分，所以要单独更新本地与云端。
 * @param {string[]|string} rids addPractice 返回的 rid
 * @param {number} mood 0–10
 */
export function patchLogMood(rids, mood) {
  const list = (Array.isArray(rids) ? rids : [rids]).filter(Boolean)
  const score = normScore(mood)
  if (!list.length || score === null) return

  const all = readLocal()
  let changed = false
  all.forEach((l) => {
    if (list.indexOf(l.rid) < 0) return
    l.mood = score
    // 无论是否已上云都置待同步：已上云的走 mood update，
    // 未上云的会随 add 带上分数；add 途中被打分则由 syncPending 的比对兜住
    l.moodSynced = 0
    changed = true
  })
  if (changed) writeLocal(all)
  if (changed) syncMoods()
}

/**
 * 修正一条已记录的觉察：一句话、场景、通道、回来次数、安定度。
 * 本地立即生效；已上云的走 patch 通道，断网时留给下次启动重试。
 * @param {string} rid
 * @param {{note?:string, scene?:string, sense?:string, recall?:number, mood?:number}} patch
 * @returns {object|null} 改后的记录
 */
export function updateLog(rid, patch) {
  if (!rid) return null
  const p = patch || {}
  const all = readLocal()
  let target = null
  all.forEach((l) => {
    if (l.rid !== rid) return
    if ('note' in p) l.note = normNote(p.note)
    if ('scene' in p) l.scene = normScene(p.scene)
    if ('sense' in p) l.sense = normSense(p.sense)
    if ('recall' in p) l.recall = normRecall(p.recall)
    if ('mood' in p) {
      l.mood = normScore(p.mood)
      l.moodSynced = l.mood == null ? 1 : 0
    }
    l.patchDirty = 1
    target = l
  })
  if (!target) return null
  writeLocal(all)
  syncDirty()
  return target
}

/**
 * 删掉一条记录。已上云的先标记待删、云端删成功后再从本地清掉；
 * 还没上云的直接从本地消失（不能让它下次启动又被补传上去）。
 */
export function removeLog(rid) {
  if (!rid) return
  const all = readLocal()
  const next = []
  all.forEach((l) => {
    if (l.rid !== rid) {
      next.push(l)
      return
    }
    if (l.synced) {
      l.deleted = 1
      l.patchDirty = 1
      next.push(l)
    }
  })
  writeLocal(next)
  syncDirty()
}

/** 把本地改过/删过的记录同步到云端（幂等，失败留待下次启动重试） */
export function syncDirty() {
  const all = readLocal()
  const dels = all.filter((l) => l.deleted === 1).map((l) => l.rid)
  const edits = all.filter((l) => l.deleted !== 1 && l.patchDirty === 1 && l.synced)
  if (!dels.length && !edits.length) return

  const owner = getSyncCode()

  if (dels.length) {
    callCloud(
      { action: 'del', owner, rids: dels },
      () => {
        const cur = readLocal().filter((l) => !(l.deleted === 1 && dels.indexOf(l.rid) >= 0))
        writeLocal(cur)
      },
      (msg) => console.log('[practice] delete deferred:', msg)
    )
  }

  if (edits.length) {
    const items = edits.map((l) => ({
      rid: l.rid,
      note: l.note || '',
      scene: l.scene || '',
      sense: l.sense || '',
      recall: l.recall || 0,
      mood: l.mood == null ? null : l.mood,
    }))
    callCloud(
      { action: 'patch', owner, items },
      () => {
        const cur = readLocal()
        let changed = false
        cur.forEach((l) => {
          if (l.patchDirty === 1 && l.deleted !== 1 && items.some((it) => it.rid === l.rid)) {
            l.patchDirty = 0
            changed = true
          }
        })
        if (changed) writeLocal(cur)
      },
      (msg) => console.log('[practice] patch deferred:', msg)
    )
  }
}

/** 云端记录 → 本地记录（字段归一，标记为已同步） */
function fromCloud(l) {
  return {
    rid: l.rid,
    type: l.type,
    start: l.start,
    dur: l.dur,
    mood: l.mood == null ? null : l.mood,
    pre: l.pre == null ? null : l.pre,
    scene: l.scene || '',
    recall: l.recall || 0,
    sense: l.sense || '',
    note: l.note || '',
    quick: l.quick ? 1 : 0,
    synced: 1,
    moodSynced: 1,
    patchDirty: 0,
  }
}

/* 云端分页：每页 500 条，按 start 升序走；旧云函数不认 offset 时靠 rid 去重兜底 */
const PAGE = 500

/**
 * 查询时间范围内的记录：本地 + 云端按 rid 合并（云端失败仍返回本地部分）。
 * 云端记录较多时自动翻页，不需要调用方关心。
 * @param {number} fromMs 含
 * @param {number} toMs   含
 * @param {(list:Array, source:'cloud'|'local')=>void} cb
 * @param {{limitHistory?:boolean}} [opt] 传 true 时只回本地，不发云端请求
 */
export function queryRange(fromMs, toMs, cb, opt) {
  const local = readLocal().filter((l) => l.start >= fromMs && l.start <= toMs && l.deleted !== 1)
  local.sort((a, b) => a.start - b.start)

  if (opt && opt.limitHistory) {
    cb(local, 'local')
    return
  }

  const cloud = []
  const seen = {}
  let offset = 0
  let settled = false

  /** 合并：本地优先（本地可能带着还没补传的修改），云端补上本地没有的 */
  const flush = (source) => {
    const byRid = {}
    const localRid = {}
    const merged = []
    local.forEach((l) => {
      byRid[l.rid] = true
      localRid[l.rid] = true
      merged.push(l)
    })
    cloud.forEach((l) => {
      if (!byRid[l.rid]) {
        byRid[l.rid] = true
        merged.push(fromCloud(l))
      }
    })
    // 云端有而本地没有的记录回写缓存，离线打开记录页仍有完整数据
    const fresh = cloud.filter((l) => !localRid[l.rid])
    if (fresh.length) {
      const all = readLocal()
      fresh.forEach((l) => {
        if (!all.some((x) => x.rid === l.rid)) all.push(fromCloud(l))
      })
      writeLocal(all)
    }
    merged.sort((a, b) => a.start - b.start)
    cb(merged, source)
  }

  const step = () => {
    callCloud(
      { action: 'query', owner: getSyncCode(), from: fromMs, to: toMs, offset, limit: PAGE },
      (r) => {
        const list = (r && r.list) || []
        let fresh = 0
        list.forEach((l) => {
          if (!l || !l.rid || seen[l.rid]) return
          seen[l.rid] = true
          cloud.push(l)
          fresh += 1
        })
        const total = typeof r.total === 'number' ? r.total : null
        const more = total !== null ? cloud.length < total : list.length >= PAGE
        // 本页全是见过的（旧云函数忽略 offset），或者已经取够，就收尾
        if (more && fresh > 0) {
          offset += list.length
          step()
          return
        }
        if (settled) return
        settled = true
        flush('cloud')
      },
      (msg) => {
        if (settled) return
        settled = true
        if (cloud.length) {
          flush('cloud')
          return
        }
        cb(local, 'local')
        console.log('[practice] query fell back to local:', msg)
      }
    )
  }

  step()
}

/* ---------- 进行中的会话（统计页实时弧用，不写入记录） ---------- */

/**
 * 写入「进行中」状态。练习/跟练页在开始、暂停时调用；段落完成/结算后清除。
 * @param {{type:'timer'|'audio', start:number, base:number, running:boolean, expectEnd?:number}} info
 *   start    本次会话开始时间戳
 *   base     已累计时长（毫秒，不含 running 段）
 *   running  是否正在走表
 *   expectEnd 预计结束时间戳（仅练习段有，用于防止后台长时间不动的脏数据）
 */
export function setLive(info) {
  if (!info || (info.type !== 'timer' && info.type !== 'audio')) return
  const rec = {
    type: info.type,
    start: Number(info.start) || Date.now(),
    base: Math.max(0, Number(info.base) || 0),
    running: !!info.running,
    expectEnd: Number(info.expectEnd) || 0,
    updatedAt: Date.now(),
  }
  try {
    uni.setStorageSync(LIVE_KEY, rec)
  } catch (e) {}
}

/** 清除进行中状态；传 type 时只清对应类型（避免练习与跟练互相误清） */
export function clearLive(type) {
  let cur = null
  try {
    cur = uni.getStorageSync(LIVE_KEY)
  } catch (e) {
    return
  }
  if (!cur || !cur.type) return
  if (type && cur.type !== type) return
  try {
    uni.removeStorageSync(LIVE_KEY)
  } catch (e) {}
}

/**
 * 读取当前进行中的会话（含已走到现在的时长）。
 * 过期/过短视为无：超过预计结束 5 分钟（后台被杀等）或 6 小时未更新即失效。
 * @returns {{type:string, start:number, dur:number}|null}
 */
export function getLive() {
  let v = null
  try {
    v = uni.getStorageSync(LIVE_KEY)
  } catch (e) {
    return null
  }
  if (!v || !v.start || !v.type) return null
  const now = Date.now()
  if (v.expectEnd && now > v.expectEnd + 30 * 60000) return null
  if (now - (v.updatedAt || v.start) > 6 * 3600000) return null
  let dur = (v.base || 0) + (v.running ? now - (v.updatedAt || now) : 0)
  // 练习段时长封顶在段本身，防止暂停后 resume 的边界误差把时长放大
  if (v.expectEnd) dur = Math.min(dur, Math.max(0, v.expectEnd - v.start))
  if (dur < 5000) return null
  return { type: v.type, start: v.start, dur, paused: !v.running }
}
