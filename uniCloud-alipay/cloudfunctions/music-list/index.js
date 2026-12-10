'use strict'

/**
 * 冥想音频播放列表（云数据库驱动）+ 时长自动补全
 *
 * 数据表：music_tracks
 *   字段：title 标题 / sub 副标题 / dir 存储目录 / file 文件名 /
 *        duration 时长(秒，可为 0，由本函数自动补全) / sort 排序 / enabled 是否上架
 *
 * 为什么清单存数据库：uniCloud 内置云存储没有列目录接口，
 * CDN 也不开放目录列举，云函数无法自动扫描音乐目录。
 *
 * 日常使用：
 *   加歌 → 上传 mp3 到云存储目录 → music_tracks 表加一条记录（duration 可填 0）
 *        → 打开播放页时本函数会自动解析 mp3 头部，把真实时长写回记录
 *   批量补时长 → 调用本函数 { action: 'syncDuration' }（一次最多修 20 条）
 *
 * 时长解析原理：Range 请求拉取 mp3 前 64KB →
 *   优先读 Xing/Info/VBRI 头的帧数（VBR 精确）→ 否则按 总大小/码率 估算（CBR）。
 *   只支持 mp3；其它格式返回 0，由播放器端用元数据兜底。
 */

// 云存储公开 CDN 前缀（服务空间 env-00jy773knhb9）
const CDN = 'https://env-00jy773knhb9.normal.cloudstatic.cn'
const COLLECTION = 'music_tracks'

/** 表为空时的初始曲目（与当前播放列表一致） */
const FALLBACK_TRACKS = [
  {
    title: '20 分钟躺平冥想',
    sub: 'Yoga Nidra · 海洋版',
    dir: 'Music_Ku/ZhengNian_Music',
    file: 'YogaNidra海洋版.mp3',
    duration: 1320,
  },
  {
    title: '20 分钟躺平冥想',
    sub: '速效休息 · 重启大脑',
    dir: 'Music_Ku/ZhengNian_Music',
    file: '重启大脑提高专注力.mp3',
    duration: 1265,
  },
  {
    title: '10 分钟专注训练',
    sub: '0 基础冥想',
    dir: 'Music_Ku/ZhengNian_Music',
    file: '10分钟专注训练-0基础冥想.mp3',
    duration: 619,
  },
  {
    title: '10 分钟缓解负面情绪',
    sub: '顺毛冥想 · 肯定自我',
    dir: 'Music_Ku/ZhengNian_Music',
    file: '10分钟缓解负面情绪-顺毛冥想.mp3',
    duration: 821,
  },
]

/** 逐段编码，避免中文/空格在原生播放器里出问题 */
function buildUrl(dir, file) {
  const dirPart = String(dir || '')
    .split('/')
    .filter(Boolean)
    .map(encodeURIComponent)
    .join('/')
  return CDN + '/' + (dirPart ? dirPart + '/' : '') + encodeURIComponent(file)
}

/** 统一成客户端要的结构 */
function toTrack(doc, i) {
  const id = doc._id || doc.id || 'track-' + i
  return {
    id,
    title: doc.title || String(doc.file || '').replace(/\.[^.]+$/, ''),
    sub: doc.sub || '',
    duration: Number(doc.duration) || 0,
    dir: doc.dir || '',
    file: doc.file || '',
    url: doc.url || buildUrl(doc.dir, doc.file),
    sort: typeof doc.sort === 'number' ? doc.sort : i,
  }
}

function fallbackList() {
  return FALLBACK_TRACKS.map((t, i) =>
    toTrack(Object.assign({}, t, { _id: 'seed-' + i, sort: i }), i)
  )
}

/* ============ mp3 时长自动解析 ============ */

const MP3_BITRATES = {
  // 键：1=Layer III  2=Layer II  3=Layer I；值单位 kbps
  v1: {
    1: [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320],
    2: [0, 32, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 384],
    3: [0, 32, 64, 96, 128, 160, 192, 224, 256, 288, 320, 352, 384, 416, 448],
  },
  v2: {
    1: [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160],
    2: [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160],
    3: [0, 32, 48, 56, 64, 80, 96, 112, 128, 144, 160, 176, 192, 224, 256],
  },
}
const MP3_SAMPLE_RATES = {
  3: [44100, 48000, 32000], // MPEG1
  2: [22050, 24000, 16000], // MPEG2
  0: [11025, 12000, 8000], // MPEG2.5
}

function readAscii(b, o) {
  if (!b || o < 0 || o + 4 > b.length) return ''
  return String.fromCharCode(b[o], b[o + 1], b[o + 2], b[o + 3])
}

function readUInt32(b, o) {
  if (!b || o < 0 || o + 4 > b.length) return 0
  return (((b[o] << 24) | (b[o + 1] << 16) | (b[o + 2] << 8) | b[o + 3]) >>> 0)
}

function parseMp3FrameHeader(b, i) {
  if (i + 4 > b.length) return null
  const verBits = (b[i + 1] >> 3) & 3 // 3=MPEG1 2=MPEG2 0=MPEG2.5
  if (verBits === 1) return null
  const layerBits = (b[i + 1] >> 1) & 3 // 3=I 2=II 1=III
  if (layerBits === 0) return null
  const brIdx = (b[i + 2] >> 4) & 15
  const srIdx = (b[i + 2] >> 2) & 3
  if (brIdx === 0 || brIdx === 15 || srIdx === 3) return null
  const verKey = verBits === 3 ? 'v1' : 'v2'
  const bitrate = MP3_BITRATES[verKey][layerBits][brIdx]
  const sampleRate = MP3_SAMPLE_RATES[verBits][srIdx]
  if (!bitrate || !sampleRate) return null
  let samplesPerFrame
  if (layerBits === 3) samplesPerFrame = 384
  else if (layerBits === 2) samplesPerFrame = 1152
  else samplesPerFrame = verBits === 3 ? 1152 : 576
  const channelMode = (b[i + 3] >> 6) & 3 // 3=单声道
  const sideInfoSize =
    layerBits !== 1
      ? 0
      : verBits === 3
        ? channelMode === 3
          ? 17
          : 32
        : channelMode === 3
          ? 9
          : 17
  return { bitrate, sampleRate, samplesPerFrame, sideInfoSize }
}

/**
 * 从 mp3 头部字节解析时长（秒）。
 * 优先 VBRI / Xing(Info) 帧计数（VBR 精确），否则按 CBR 用 总大小/码率 估算。
 * 只支持 mp3；m4a 等格式返回 0。
 */
function parseMp3Duration(buf, totalSize) {
  if (!buf || buf.length < 64 || !totalSize) return 0
  let off = 0
  // ID3v2 标签
  if (buf[0] === 0x49 && buf[1] === 0x44 && buf[2] === 0x33) {
    if (buf.length < 10) return 0
    const tagSize =
      ((buf[6] & 0x7f) << 21) |
      ((buf[7] & 0x7f) << 14) |
      ((buf[8] & 0x7f) << 7) |
      (buf[9] & 0x7f)
    off = 10 + tagSize
  }
  const limit = Math.min(buf.length - 64, off + 8192)
  for (let i = off; i < limit; i++) {
    if (buf[i] !== 0xff || (buf[i + 1] & 0xe0) !== 0xe0) continue
    const h = parseMp3FrameHeader(buf, i)
    if (!h) continue
    // VBRI（Fraunhofer VBR 头，位于帧起始 +36）
    if (readAscii(buf, i + 36) === 'VBRI') {
      const frames = readUInt32(buf, i + 36 + 14)
      if (frames > 0) return (frames * h.samplesPerFrame) / h.sampleRate
    }
    // Xing / Info（常见 VBR 头，位于帧头 + 边信息长度）
    const xo = i + 4 + h.sideInfoSize
    const tag = readAscii(buf, xo)
    if (tag === 'Xing' || tag === 'Info') {
      const flags = readUInt32(buf, xo + 4)
      if (flags & 0x1) {
        const frames = readUInt32(buf, xo + 8)
        if (frames > 0) return (frames * h.samplesPerFrame) / h.sampleRate
      }
      // 有头但没帧数标记 → 落到 CBR 估算
    }
    // CBR 估算：（总字节 - ID3 标签）* 8 / 码率
    return (8 * Math.max(0, totalSize - off)) / (h.bitrate * 1000)
  }
  return 0
}

/** 拉 mp3 头部字节并解析时长；失败返回 0 */
async function computeDurationFromCdn(url) {
  if (!uniCloud || !uniCloud.httpclient || !uniCloud.httpclient.request) return 0
  let res
  try {
    res = await uniCloud.httpclient.request(url, {
      method: 'GET',
      headers: { Range: 'bytes=0-65535' },
      timeout: 10000,
    })
  } catch (e) {
    console.error('[music-list] fetch mp3 head failed', url, e)
    return 0
  }
  const status = res && res.status
  if (status !== 206 && status !== 200) return 0
  const buf = res && res.data
  if (!buf || !buf.length) return 0
  if (status === 200 && buf.length > 2 * 1024 * 1024) return 0 // CDN 忽略 Range 返回全文件，放弃
  const headers = res.headers || {}
  const cr = String(headers['content-range'] || headers['Content-Range'] || '')
  let total = 0
  const m = /\/(\d+)\s*$/.exec(cr)
  if (m) total = parseInt(m[1], 10)
  if (!total && status === 200) {
    const cl = headers['content-length'] || headers['Content-Length']
    if (cl) total = parseInt(String(cl), 10)
  }
  return parseMp3Duration(buf, total)
}

/** 给 duration 为 0/缺失的记录补时长：解析 CDN 文件头 + 写回数据库 */
async function fixPendingDurations(col, docs, limit) {
  const pending = (docs || [])
    .filter((d) => d && d.enabled !== false && !d.duration)
    .slice(0, limit || 3)
  const fixed = []
  for (const d of pending) {
    const url = d.url || buildUrl(d.dir, d.file)
    const sec = await computeDurationFromCdn(url)
    if (sec > 0) {
      const rounded = Math.round(sec)
      d.duration = rounded
      try {
        await col.doc(d._id).update({
          duration: rounded,
          durationSyncAt: Date.now(),
          durationSource: 'auto-mp3',
        })
      } catch (e) {
        console.error('[music-list] update duration failed', d.file, e)
      }
      fixed.push({ id: d._id, file: d.file, duration: rounded })
    }
  }
  return fixed
}

/** 首次调用时把初始曲目写进表；返回 { added, errors }，不抛异常 */
async function seedIfEmpty(col) {
  // 表不存在时 count 可能报错，改用两种方式探测
  let hasData = false
  try {
    const c = await col.count()
    const total =
      Number(c && (c.total !== undefined ? c.total : c.result && c.result.total)) || 0
    hasData = total > 0
  } catch (e1) {
    try {
      const probe = await col.limit(1).get()
      hasData = !!((probe && probe.data) || []).length
    } catch (e2) {
      hasData = false
    }
  }
  if (hasData) return { added: 0, errors: [] }

  const errors = []
  for (let i = 0; i < FALLBACK_TRACKS.length; i++) {
    const t = FALLBACK_TRACKS[i]
    try {
      await col.add({
        title: t.title,
        sub: t.sub || '',
        dir: t.dir,
        file: t.file,
        duration: t.duration || 0,
        sort: i,
        enabled: true,
        createTime: Date.now(),
      })
    } catch (e) {
      errors.push(((e && (e.errMsg || e.message)) || String(e)).slice(0, 200))
    }
  }
  return { added: FALLBACK_TRACKS.length - errors.length, errors }
}

// 仅供本地测试使用，云端不依赖
exports.__parseMp3Duration = parseMp3Duration

exports.main = async (event = {}) => {
  const action = event.action || 'list'

  let db = null
  try {
    db = uniCloud.database()
  } catch (e) {
    console.error('[music-list] get database failed', e)
  }

  // 拿不到数据库（未关联服务空间/本地无环境）：列表走内置兜底，管理操作直接报错
  if (!db) {
    if (action === 'list') {
      const list = fallbackList()
      return {
        errCode: 0,
        errMsg: 'database unavailable',
        source: 'fallback',
        dir: event.dir || null,
        count: list.length,
        list,
      }
    }
    return { errCode: 'music-db-unavailable', errMsg: '数据库不可用' }
  }

  const col = db.collection(COLLECTION)

  /* ---- 管理操作：新增 ---- */
  if (action === 'add') {
    if (!event.file) {
      return { errCode: 'music-file-required', errMsg: '缺少 file 参数' }
    }
    try {
      const res = await col.add({
        title: event.title || String(event.file).replace(/\.[^.]+$/, ''),
        sub: event.sub || '',
        dir: event.dir || '',
        file: event.file,
        duration: Number(event.duration) || 0,
        sort: typeof event.sort === 'number' ? event.sort : Date.now(),
        enabled: event.enabled === false ? false : true,
        createTime: Date.now(),
      })
      return { errCode: 0, errMsg: 'ok', id: res.id, file: event.file }
    } catch (e) {
      console.error('[music-list] add failed', e)
      return {
        errCode: 'music-add-failed',
        errMsg: (e && (e.errMsg || e.message)) || '写入失败，请先在控制台新建 music_tracks 集合',
      }
    }
  }

  /* ---- 管理操作：删除 ---- */
  if (action === 'remove') {
    if (!event.id) return { errCode: 'music-id-required', errMsg: '缺少 id 参数' }
    try {
      await col.doc(event.id).remove()
      return { errCode: 0, errMsg: 'ok', id: event.id }
    } catch (e) {
      console.error('[music-list] remove failed', e)
      return { errCode: 'music-remove-failed', errMsg: (e && (e.errMsg || e.message)) || '删除失败' }
    }
  }

  /* ---- 管理操作：手动初始化 ---- */
  if (action === 'seed') {
    const r = await seedIfEmpty(col)
    if (r.errors && r.errors.length) {
      console.error('[music-list] seed errors', r.errors)
      return {
        errCode: 'music-seed-failed',
        errMsg: '初始化失败，请先在控制台新建 music_tracks 表',
        added: r.added,
        errors: r.errors,
      }
    }
    return {
      errCode: 0,
      errMsg: r.added ? '已初始化 ' + r.added + ' 条' : '表内已有数据，未重复写入',
      added: r.added,
    }
  }

  /* ---- 批量补时长：把 duration 为 0/缺失的记录自动填上 ---- */
  if (action === 'syncDuration') {
    let allDocs = []
    try {
      const res = await col.orderBy('sort', 'asc').limit(200).get()
      allDocs = (res && res.data) || []
    } catch (e) {
      return {
        errCode: 'music-db-unavailable',
        errMsg: (e && (e.errMsg || e.message)) || '查询失败',
      }
    }
    const pendingCount = allDocs.filter((d) => d && d.enabled !== false && !d.duration).length
    const fixed = await fixPendingDurations(col, allDocs, 20)
    return {
      errCode: 0,
      errMsg: 'ok',
      pending: pendingCount,
      fixedCount: fixed.length,
      fixed,
    }
  }

  /* ---- 列表 ---- */
  const dir = event.dir || ''
  let docs = []
  let source = 'db'
  let errMsg = 'ok'

  try {
    let query = col.orderBy('sort', 'asc').limit(200)
    if (dir) query = col.where({ dir }).orderBy('sort', 'asc').limit(200)
    const res = await query.get()
    docs = (res && res.data) || []
    if (!docs.length) {
      // 表为空时自动初始化；表不存在时初始化会失败，失败原因带回给调用方
      const r = await seedIfEmpty(col)
      if (r && r.errors && r.errors.length) {
        source = 'fallback'
        errMsg = '写入 music_tracks 失败：' + r.errors[0]
        console.error('[music-list] seed errors', r.errors)
      } else {
        const res2 = await col.orderBy('sort', 'asc').limit(200).get()
        docs = (res2 && res2.data) || []
      }
    }
  } catch (e) {
    source = 'fallback'
    errMsg = (e && (e.errMsg || e.message)) || 'database unavailable'
    console.error('[music-list] query failed', e)
    docs = []
  }

  // 给缺时长的记录顺手补上（最多 3 条，控制列表接口耗时）
  let durationFixed = []
  try {
    durationFixed = await fixPendingDurations(col, docs, 3)
  } catch (e) {
    console.error('[music-list] fix durations failed', e)
  }

  let list = docs
    .filter((d) => d && d.enabled !== false)
    .map((d, i) => toTrack(d, i))

  if (!list.length) {
    source = source === 'db' ? 'fallback' : source
    list = fallbackList()
  }

  if (dir) {
    const filtered = list.filter((t) => t.dir === dir)
    if (filtered.length) list = filtered
  }

  return {
    errCode: 0,
    errMsg,
    source,
    dir: dir || null,
    count: list.length,
    durationFixed: durationFixed && durationFixed.length ? durationFixed : undefined,
    list,
  }
}