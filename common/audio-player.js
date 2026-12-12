/**
 * 播放器适配层
 *
 * 为什么需要它：
 * - 微信小程序的 innerAudioContext 是「前台音频」，切后台/锁屏就停；
 *   长音频（10–20 分钟躺平冥想）必须用 backgroundAudioManager 才能在锁屏后继续。
 * - 后台音频是全局单例，赋值 src 即自动播放，且需要先填 title 等元数据；
 *   这些差异集中在这里抹平，页面里只面对一套 play/pause/seek/事件。
 *
 * 统一接口：
 *   player.setMeta({ title, epname, singer, coverImgUrl })
 *   player.src = url        小程序端会延迟到 play() 才真正赋值（避免一进页面就播）
 *   player.play() / pause() / stop() / seek(sec) / destroy()
 *   player.on('play' | 'pause' | 'stop' | 'ended' | 'error' | 'waiting' | 'timeupdate' | 'canplay' | 'prev' | 'next', fn)
 *   player.currentTime / player.duration  （均为秒）
 */

const EVENT_API = {
  canplay: 'Canplay',
  play: 'Play',
  pause: 'Pause',
  stop: 'Stop',
  ended: 'Ended',
  error: 'Error',
  waiting: 'Waiting',
  timeupdate: 'TimeUpdate',
  seeked: 'Seeked',
  prev: 'Prev',
  next: 'Next',
}

function apiName(prefix, event) {
  const tail = EVENT_API[event]
  return tail ? prefix + tail : ''
}

/** 微信小程序：后台音频（锁屏不断，带系统播放控制） */
export function createBgmPlayer(manager) {
  const mgr =
    manager ||
    (typeof wx !== 'undefined' && wx.getBackgroundAudioManager
      ? wx.getBackgroundAudioManager()
      : null)
  if (!mgr) return createInnerPlayer()

  const handlers = {}
  let pendingSrc = ''
  let pendingSeek = 0
  let meta = { title: '', epname: '', singer: '', coverImgUrl: '' }

  /** 把延迟的 src 真正写进去（赋值即开始播放） */
  const applySrc = () => {
    if (!pendingSrc) return false
    const src = pendingSrc
    pendingSrc = ''
    try {
      if (meta.title) mgr.title = meta.title
      if (meta.epname) mgr.epname = meta.epname
      if (meta.singer) mgr.singer = meta.singer
      if (meta.coverImgUrl) mgr.coverImgUrl = meta.coverImgUrl
      if (pendingSeek > 0) mgr.startTime = pendingSeek
      pendingSeek = 0
      mgr.src = src
    } catch (e) {
      console.warn('[audio] bgm set src failed', e && (e.errMsg || e.message))
    }
    return true
  }

  return {
    // 全局单例：重建时只复位，不销毁
    singleton: true,
    // 后台音频：大文件首包可能更慢，页面据此放宽超时判定
    background: true,

    setMeta(info) {
      meta = Object.assign({}, meta, info || {})
    },

    on(event, fn) {
      const api = apiName('on', event)
      if (!api || typeof mgr[api] !== 'function') return
      handlers[event] = fn
      try {
        mgr[api](fn)
      } catch (e) {}
    },

    set src(v) {
      pendingSrc = v || ''
    },
    get src() {
      return mgr.src || pendingSrc
    },

    play() {
      // src 是延迟写入的：真正赋值时系统会自动开播，不用再 play 一次
      if (applySrc()) return
      // 既没有待播地址、底层也没有 src：直接 play 会报「src 为空」，宁可不动
      if (!mgr.src) return
      // 已经放到结尾（单曲循环/再听一次）：重设 src 比 seek+play 更稳
      if (mgr.duration && mgr.currentTime >= mgr.duration - 0.2) {
        pendingSrc = mgr.src
        pendingSeek = 0
        applySrc()
        return
      }
      try {
        mgr.play()
      } catch (e) {}
    },

    pause() {
      try {
        mgr.pause()
      } catch (e) {}
    },

    stop() {
      pendingSrc = ''
      pendingSeek = 0
      try {
        mgr.stop()
      } catch (e) {}
    },

    seek(sec) {
      const s = Math.max(0, Number(sec) || 0)
      // 还没真正载入：记下来，等 src 落地时作为起始位置
      if (pendingSrc) {
        pendingSeek = s
        return
      }
      try {
        mgr.seek(s)
      } catch (e) {}
    },

    destroy() {
      pendingSrc = ''
      pendingSeek = 0
      Object.keys(handlers).forEach((event) => {
        const api = apiName('off', event)
        if (!api || typeof mgr[api] !== 'function') return
        try {
          mgr[api](handlers[event])
        } catch (e) {}
        delete handlers[event]
      })
      try {
        mgr.stop()
      } catch (e) {}
    },

    get currentTime() {
      return Number(mgr.currentTime) || 0
    },
    get duration() {
      return Number(mgr.duration) || 0
    },
    get paused() {
      return !!mgr.paused
    },
  }
}

/** 其它端：页面级 InnerAudioContext（App/H5） */
export function createInnerPlayer() {
  const ctx = uni.createInnerAudioContext()
  // obeyMuteSwitch 在 App 端是只读属性，直接赋值会抛 TypeError 并中断初始化
  // （正是它导致音频页点播放无反应），必须 try 住；volume 同理做保护
  try {
    ctx.obeyMuteSwitch = false
  } catch (e) {
    console.log('[audio] obeyMuteSwitch is read-only on this platform')
  }
  try {
    ctx.volume = 1
  } catch (e) {}

  return {
    singleton: false,
    background: false,

    setMeta() {},

    on(event, fn) {
      const api = apiName('on', event)
      if (!api || typeof ctx[api] !== 'function') return
      try {
        ctx[api](fn)
      } catch (e) {}
    },

    set src(v) {
      try {
        ctx.src = v
      } catch (e) {}
    },
    get src() {
      return ctx.src
    },

    play() {
      try {
        ctx.play()
      } catch (e) {}
    },
    pause() {
      try {
        ctx.pause()
      } catch (e) {}
    },
    stop() {
      try {
        ctx.stop()
      } catch (e) {}
    },
    seek(sec) {
      try {
        ctx.seek(Math.max(0, Number(sec) || 0))
      } catch (e) {}
    },
    destroy() {
      try {
        ctx.destroy()
      } catch (e) {}
    },

    get currentTime() {
      return Number(ctx.currentTime) || 0
    },
    get duration() {
      return Number(ctx.duration) || 0
    },
    get paused() {
      return !!ctx.paused
    },
  }
}

/** 按平台选播放器：微信小程序走后台音频，其余端走页面音频 */
export function createPlayer() {
  // #ifdef MP-WEIXIN
  return createBgmPlayer()
  // #endif
  // #ifndef MP-WEIXIN
  return createInnerPlayer()
  // #endif
}
