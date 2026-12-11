/**
 * App 端音频路径 / 本地缓存工具
 *
 * 解决三件在 Android 原生包里才会出现的事：
 * 1. `/static/a.mp3` 这种路径在 App 里会被当成文件系统根目录，必须换成 `_www/...`
 *    或在绝对路径前补 `file://`，否则播放器可能静默失败（不报错也不出声）；
 * 2. 直接用 CDN 直链流式播放时，部分机器会「时长能读到、进度永远停在 0 秒」的假播放，
 *    这时要把音频下载到 `_doc` 再播；
 * 3. 下载用 plus.downloader 直接落到 `_doc` 缓存目录，省掉「临时文件 → 复制」这个
 *    在部分 ROM 上会失败的环节。
 *
 * 小程序端所有函数都会退化成原始行为，不影响现有链路。
 */

const CACHE_DIR = 'zn-audio'

/** 是否运行在 App（原生）里且 plus 已就绪 */
export function isApp() {
  return typeof plus !== 'undefined' && !!plus && !!plus.io
}

/** `_www/…` / `_doc/…` 这类宏路径 → App 内绝对路径 */
export function toLocalUrl(path) {
  if (!path || !isApp()) return path
  try {
    return plus.io.convertLocalFileSystemURL(path)
  } catch (e) {
    return path
  }
}

/**
 * 播放器可用的本地地址。
 * App 端只写 `/storage/...` 这类绝对路径时，播放器可能当成相对 URL 处理而静默失败，
 * 统一补成 `file:///storage/...` 后各机型都稳定。
 */
export function playableUrl(path) {
  if (!path) return path
  const abs = toLocalUrl(path)
  if (!abs) return path
  if (/^[a-zA-Z][a-zA-Z0-9+.\-]*:\/\//.test(abs)) return abs
  return 'file://' + (abs.charAt(0) === '/' ? abs : '/' + abs)
}

/**
 * static 目录音频的候选地址（按命中率排序）：
 * 1. `_www/static/x.mp3`：App 端播放器原生支持的应用资源宏路径
 * 2. `file:///.../www/static/x.mp3`：宏路径换算后的绝对地址
 * 3. `/static/x.mp3`：极端情况下的原始写法
 */
export function staticSources(path) {
  if (!path || !isApp()) return [path]
  const list = [ '_www' + path ]
  const abs = playableUrl('_www' + path)
  if (abs && list.indexOf(abs) < 0) list.push(abs)
  if (list.indexOf(path) < 0) list.push(path)
  return list
}

/** 缓存文件路径（_doc 宏），文件名只保留安全字符，避免中文名在部分 ROM 上出问题 */
export function cachePath(id) {
  const safe = String(id || 'track').replace(/[^A-Za-z0-9_-]/g, '') || 'track'
  return '_doc/' + CACHE_DIR + '/' + safe + '.mp3'
}

/** `file:///…` → `/…`，plus.downloader 的 filename 需要不带协议的路径 */
function barePath(path) {
  return path && path.indexOf('file://') === 0 ? path.slice(7) : path
}

/**
 * App 端：确保音频已缓存到本地，成功后回传可直接播放的本地宏路径（如 `_doc/…`）。
 * 中途失败一律回传 ''，由调用方决定是否退回直链。
 *
 * @param {string} url        远程地址
 * @param {string} id         曲目 id（缓存文件名）
 * @param {(p:number)=>void} onProgress 下载进度 0~100
 * @param {(localPath:string)=>void} cb 本地路径，失败为 ''
 */
export function ensureLocalAudio(url, id, onProgress, cb) {
  if (!isApp()) {
    cb('')
    return
  }
  const rel = cachePath(id)
  const absPath = barePath(toLocalUrl(rel))
  let finished = false
  const finish = (p) => {
    if (finished) return
    finished = true
    console.log('[audio] local ready:', p || 'none')
    cb(p || '')
  }

  /** 确保 _doc/zn-audio 目录存在 */
  const ensureDir = (done) => {
    if (typeof plus === 'undefined' || !plus.io || !plus.io.requestFileSystem) {
      done(false)
      return
    }
    try {
      plus.io.requestFileSystem(
        plus.io.PRIVATE_DOC,
        (fs) => {
          fs.root.getDirectory(CACHE_DIR, { create: true }, () => done(true), () => done(false))
        },
        () => done(false)
      )
    } catch (e) {
      done(false)
    }
  }

  /* 兜底：uni.downloadFile + 复制到缓存目录（plus.downloader 不可用时） */
  const downloadViaUni = () => {
    let task = null
    try {
      task = uni.downloadFile({
        url,
        success(res) {
          if (!res || res.statusCode !== 200 || !res.tempFilePath) {
            finish('')
            return
          }
          const tempAbs = barePath(toLocalUrl(res.tempFilePath))
          plus.io.requestFileSystem(plus.io.PRIVATE_DOC, (fs) => {
            fs.root.getDirectory(
              CACHE_DIR,
              { create: true },
              (dir) => {
                plus.io.resolveLocalFileSystemURL(
                  res.tempFilePath,
                  (srcEntry) => {
                    srcEntry.copyTo(dir, rel.split('/').pop(), () => finish(rel), () => finish(tempAbs))
                  },
                  () => finish(tempAbs)
                )
              },
              () => finish(tempAbs)
            )
          }, () => finish(tempAbs))
        },
        fail() {
          finish('')
        },
      })
    } catch (e) {
      finish('')
      return
    }
    if (task && task.onProgressUpdate && onProgress) {
      task.onProgressUpdate((p) => {
        if (!finished) onProgress((p && p.progress) || 0)
      })
    }
  }

  /* 主链路：plus.downloader 直接下载到 _doc 缓存目录 */
  const startDownload = () => {
    ensureDir(() => {
      if (typeof plus === 'undefined' || !plus.downloader || !plus.downloader.createDownload) {
        downloadViaUni()
        return
      }
      let task = null
      try {
        task = plus.downloader.createDownload(
          url,
          { filename: absPath || rel, retry: 1, timeout: 180 },
          (d, status) => {
            console.log('[audio] download done', status, d && d.filename)
            if (d && d.filename && status >= 200 && status < 300) finish(rel)
            else finish('')
          }
        )
      } catch (e) {
        console.warn('[audio] downloader create failed', e)
      }
      if (!task) {
        downloadViaUni()
        return
      }
      if (onProgress) {
        try {
          task.addEventListener('statechanged', (t) => {
            if (finished || !onProgress) return
            const d = t || task
            const total = d.totalSize || 0
            if (total > 0) {
              const p = Math.round(((d.downloadedSize || 0) / total) * 100)
              onProgress(Math.max(0, Math.min(99, p)))
            }
          })
        } catch (e) {
          console.warn('[audio] progress listener failed', e)
        }
      }
      try {
        task.start()
      } catch (e) {
        console.warn('[audio] downloader start failed', e)
        finish('')
      }
    })
  }

  ensureDir((ok) => {
    if (!ok) {
      startDownload()
      return
    }
    // 已有缓存：直接命中，不再走网络
    try {
      plus.io.resolveLocalFileSystemURL(
        rel,
        () => finish(rel),
        () => {
          if (!absPath) {
            startDownload()
            return
          }
          plus.io.resolveLocalFileSystemURL(absPath, () => finish(rel), () => startDownload())
        }
      )
    } catch (e) {
      startDownload()
    }
  })
}