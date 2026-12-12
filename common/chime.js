/**
 * 一声磬
 *
 * 只用于「此刻」页的微练习起止。每次播放新建一个上下文、播完销毁，
 * 避免与跟练页的后台音频、练习页的长驻磬声互相影响。
 * App 端的静态路径需要多候选兜底（见 staticSources）。
 */

import { staticSources } from './app-audio.js'

export function playChime(kind) {
  const path = kind === 'end' ? '/static/bell-end.mp3' : '/static/bell-start.mp3'
  const list = staticSources(path)
  let i = 0
  let ctx = null

  const destroy = () => {
    const c = ctx
    if (!c) return
    ctx = null
    // 留一点余音收尾时间再销毁
    setTimeout(() => {
      try {
        c.destroy()
      } catch (e) {}
    }, 200)
  }

  try {
    ctx = uni.createInnerAudioContext()
  } catch (e) {
    return
  }
  const c = ctx
  try {
    c.obeyMuteSwitch = false
    c.autoplay = false
    c.volume = 1
  } catch (e) {}
  try {
    if (typeof c.onEnded === 'function') c.onEnded(() => destroy())
    if (typeof c.onError === 'function') {
      c.onError(() => {
        if (i < list.length - 1) {
          i += 1
          try {
            c.src = list[i]
            c.play()
          } catch (e) {
            destroy()
          }
          return
        }
        destroy()
      })
    }
  } catch (e) {}

  try {
    c.src = list[i]
    c.play()
  } catch (e) {
    destroy()
  }
}