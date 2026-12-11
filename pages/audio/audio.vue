<template>
  <view class="page">
    <view class="bg">
      <view class="glow glow-a"></view>
      <view class="glow glow-b"></view>
    </view>

    <!-- ① 标题区 -->
    <view class="zone zone-header">
      <view class="brand">冥想音频</view>
      <view class="sub">
        <text class="sub-dot">·</text>
        <text>听一段，把心放下来</text>
        <text class="sub-dot">·</text>
      </view>
    </view>

    <!-- ② 唱片区（占满剩余空间，居中） -->
    <view class="zone zone-stage">
      <view class="disc" :class="{ 'is-playing': playing }" :style="discStyle">
        <view class="disc-ring"></view>
        <view class="disc-sheen"></view>
        <view class="disc-inner">
          <view class="disc-time">{{ currentText }}</view>
          <view class="disc-state">{{ stateText }}</view>
        </view>
      </view>
    </view>

    <!-- ③ 当前曲目 -->
    <view class="zone zone-info">
      <view class="track-title">{{ track.title }}</view>
      <view class="track-sub">{{ track.sub }}</view>
    </view>

    <!-- ④ 进度 -->
    <view class="zone zone-progress">
      <slider
        class="slider"
        :value="sliderValue"
        :max="sliderMax"
        :step="1"
        activeColor="#B67853"
        backgroundColor="#EDE1CF"
        block-color="#C1855F"
        :block-size="18"
        @changing="onSeekChanging"
        @change="onSeekChange"
      />
      <view class="times">
        <text>{{ currentText }}</text>
        <text>{{ totalText }}</text>
      </view>
    </view>

    <!-- ⑤ 播放控制 -->
    <view class="zone zone-controls">
      <view class="ctrl small" @click="prev">
        <view class="ico-prev">
          <view class="bar-v"></view>
          <view class="tri-l"></view>
        </view>
      </view>
      <view class="ctrl main" @click="toggle">
        <view v-if="playing" class="ico-pause">
          <view class="bar-v"></view>
          <view class="bar-v"></view>
        </view>
        <view v-else class="ico-play">
          <view class="tri-r"></view>
        </view>
      </view>
      <view class="ctrl small" @click="next">
        <view class="ico-next">
          <view class="tri-r"></view>
          <view class="bar-v"></view>
        </view>
      </view>
    </view>

    <!-- ⑥ 循环模式 + 列表入口 -->
    <view class="zone zone-bar">
      <view class="bar-btn" @click="toggleLoop">{{ loopText }}</view>
      <view class="bar-btn" @click="openList">
        <view class="ico-list">
          <view class="line"></view>
          <view class="line"></view>
          <view class="line"></view>
        </view>
        <text>列表 {{ list.length }}</text>
      </view>
    </view>

    <!-- 播放列表抽屉 -->
    <view v-if="showList" class="mask" @click="showList = false">
      <view class="sheet" @click.stop>
        <view class="sheet-head">
          <text class="sheet-title">播放列表</text>
          <text class="sheet-close" @click="showList = false">关闭</text>
        </view>
        <scroll-view scroll-y class="sheet-list">
          <view
            v-for="(item, i) in list"
            :key="item.id"
            class="item"
            :class="{ 'is-current': i === index }"
            @click="pick(i)"
          >
            <view class="item-no">
              <view v-if="i === index && playing" class="wave">
                <view class="w"></view>
                <view class="w w2"></view>
                <view class="w w3"></view>
              </view>
              <text v-else>{{ i + 1 }}</text>
            </view>
            <view class="item-text">
              <view class="item-title">{{ item.title }}</view>
              <view class="item-sub">{{ item.sub }}</view>
            </view>
            <text class="item-dur">{{ fmt(item.duration) }}</text>
          </view>
          <view class="tip">播放期间保持屏幕常亮 · 音量建议 30%</view>
        </scroll-view>
      </view>
    </view>
  </view>
</template>

<script>
import { AUDIO_LIST, resolveSrc } from '../../common/audio-list.js'
import { isApp, ensureLocalAudio, playableUrl, toLocalUrl } from '../../common/app-audio.js'

function pad(n) {
  return n < 10 ? '0' + n : String(n)
}

function fmt(sec) {
  const s = Math.max(0, Math.floor(sec || 0))
  const m = Math.floor(s / 60)
  return pad(m) + ':' + pad(s % 60)
}

export default {
  data() {
    const list = AUDIO_LIST
    return {
      list,
      index: 0,
      playing: false,
      current: 0,
      duration: list[0].duration || 0,
      dragging: false,
      dragValue: 0,
      loop: 'list', // list | single
      stateText: '轻触播放',
      showList: false,
      discSize: 200,
    }
  },

  computed: {
    track() {
      return this.list[this.index] || {}
    },
    currentText() {
      return fmt(this.dragging ? this.dragValue : this.current)
    },
    totalText() {
      return fmt(this.duration || this.track.duration)
    },
    sliderMax() {
      const d = Math.floor(this.duration || this.track.duration || 0)
      return d > 0 ? d : 1
    },
    sliderValue() {
      return this.dragging ? this.dragValue : Math.floor(this.current)
    },
    loopText() {
      return this.loop === 'single' ? '单曲循环' : '顺序循环'
    },
    discStyle() {
      const s = Math.round(this.discSize)
      return { width: s + 'px', height: s + 'px' }
    },
  },

  onLoad() {
    this._alive = true
    this._srcEmpty = false
    this._keepOn = false
    this._wantPlay = false
    this._started = false
    this._dlTried = false
    this._directBroken = false
    this._downloading = false
    this._stallTimer = null
    this._localPath = ''
    this._pathRetried = false
    // 唱片按窗口尺寸收缩，短屏（含导航栏占位）下也不会撑破页面
    const info = uni.getSystemInfoSync()
    const w = info.windowWidth || 375
    const h = info.windowHeight || 667
    this.discSize = Math.round(Math.min(w * 0.62, h * 0.44, 236))
    // #ifdef MP-WEIXIN
    // iOS 静音开关下也要出声；同时避免被其它音频打断后无声
    if (typeof wx !== 'undefined' && wx.setInnerAudioOption) {
      wx.setInnerAudioOption({ obeyMuteSwitch: false, mixWithOther: false })
    }
    // #endif
    this.initAudio()
    this.loadTrack(0, false)
    // 云端清单优先：云函数可用时用它的列表，否则用本文件内置清单
    this.fetchCloudList()
  },

  onShow() {
    if (this.playing) this.keepScreenOn()
  },

  onUnload() {
    this._alive = false
    this.stopWatchdog()
    this.stopStallWatch()
    this._dlToken = (this._dlToken || 0) + 1
    this._downloading = false
    if (this.audio) {
      try {
        this.audio.stop()
        this.audio.destroy()
      } catch (e) {}
      this.audio = null
    }
    this.releaseKeepScreenOn()
  },

  methods: {
    fmt,

    /* ---------- 云端播放列表 ---------- */
    /** 拉取云函数 music-list 的列表；未关联服务空间/未部署时静默回退到内置清单 */
    fetchCloudList() {
      if (typeof uniCloud === 'undefined' || !uniCloud.callFunction) return
      if (this._fetching) return
      this._fetching = true
      let done = false
      const timer = setTimeout(() => {
        done = true
        this._fetching = false
      }, 12000)

      let task = null
      try {
        task = uniCloud.callFunction({ name: 'music-list' })
      } catch (e) {
        // 未关联服务空间时可能同步抛错，直接沿用内置清单
        console.warn('[audio] callFunction unavailable', e)
        clearTimeout(timer)
        this._fetching = false
        return
      }

      Promise.resolve(task)
        .then((res) => {
          done = true
          this._fetching = false
          clearTimeout(timer)
          const list = res && res.result && res.result.list
          if (!this._alive || !Array.isArray(list) || !list.length) return
          this.applyRemoteList(list)
        })
        .catch((e) => {
          if (!done) {
            done = true
            clearTimeout(timer)
          }
          this._fetching = false
          console.warn('[audio] cloud list failed, fallback to local list', e)
        })
    },

    /** 打开播放列表抽屉：顺手刷新一次云端清单，保证每次看到最新 */
    openList() {
      this.showList = true
      this.fetchCloudList()
    },

    applyRemoteList(list) {
      const old = this.list
      const base = (u) => String(u || '').split('?')[0].split('/').pop()
      const next = list
        .filter((it) => it && it.url)
        .map((it, i) => {
          const hit = old.find((t) => base(t.remote) === base(it.url))
          return {
            id: it.id || 'cloud-' + i,
            title: it.title || base(it.url).replace(/\.[^.]+$/, ''),
            sub: it.sub || '',
            duration: it.duration || (hit && hit.duration) || 0,
            remote: it.url,
            local: '',
          }
        })

      if (!next.length) return
      const same =
        next.length === old.length && next.every((t, i) => t.remote === old[i].remote)
      if (same) return

      this.list = next
      // 正在播放时不打断当前曲目，下次进入/切歌自然生效
      if (!this.playing && !this._downloading) this.loadTrack(0, false)
    },

    /* ---------- 播放器 ---------- */
    initAudio() {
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

      const on = (name, fn) => {
        if (typeof ctx[name] === 'function') ctx[name](fn)
      }

      on('onCanplay', () => {
        this._waiting = false
        if (ctx.duration && ctx.duration > 0) this.duration = ctx.duration
        // 还没真正开始播（App 端刚设完 src 立刻 play 常被忽略），这里补一次
        if (this._wantPlay && !this._started) {
          try {
            ctx.play()
          } catch (e) {}
        }
      })

      on('onPlay', () => {
        this._started = true
        this._waiting = false
        this.stopWatchdog()
        this.playing = true
        this.stateText = '播放中'
        this.keepScreenOn()
      })

      on('onPause', () => {
        this.playing = false
        this.stateText = '已暂停'
        this.releaseKeepScreenOn()
      })

      // stop 只由本页调用（切歌 / 退出），不在这里改播放状态，避免切歌时状态错乱
      on('onStop', () => {
        if (this.playing) this.keepScreenOn()
        else this.releaseKeepScreenOn()
      })

      on('onWaiting', () => {
        // 在缓冲说明播放器已经开始拉流，不能当“没反应”处理
        this._waiting = true
        this.stateText = '缓冲中'
      })

      on('onTimeUpdate', () => {
        this._started = true
        this._waiting = false
        this.stopWatchdog()
        this.current = ctx.currentTime || 0
        if (ctx.duration && ctx.duration > 0) this.duration = ctx.duration
        if (this.current > 1.2) this.stopStallWatch()
        if (this.stateText === '缓冲中') this.stateText = '播放中'
      })

      on('onEnded', () => this.onEnded())

      on('onError', (e) => this.onAudioError(e))

      this.audio = ctx
    },

    /** 播放器报错：首次失败自动重建播放器重试一次，仍失败则把错误码显示出来 */
    onAudioError(e) {
      const code = (e && (e.errCode || e.code)) || ''
      const msg = (e && (e.errMsg || e.message)) || ''
      this.playing = false
      this.releaseKeepScreenOn()
      this.stopWatchdog()
      this.stopStallWatch()
      console.warn('[audio] play error', code, msg, resolveSrc(this.track))

      // App 端：本地文件用 file:// 播不了时，换回不带协议的绝对路径再试一次
      if (isApp() && this._localPath && !this._pathRetried) {
        this._pathRetried = true
        const plain = toLocalUrl(this._localPath)
        if (plain && /^file:\/\//.test(playableUrl(this._localPath))) {
          console.log('[audio] retry plain local path', plain)
          try {
            this.audio.src = plain
            this.audio.play()
            this.playing = true
            this.stateText = '播放中'
            this.keepScreenOn()
            this.startWatchdog()
            this.startStallWatch()
            return
          } catch (e) {
            console.warn('[audio] retry plain path failed', e)
          }
        }
      }

      // 直链播不了时直接转下载，不再做无意义的重建重试
      if (!this._srcEmpty && !this._dlTried) {
        this.tryDownload()
        return
      }

      this.stateText = code ? '加载失败 ' + code : '加载失败'
      uni.showToast({
        title: (this._srcEmpty ? '尚未配置音频地址' : '音频加载失败') + (code ? ' ' + code : ''),
        icon: 'none',
      })
    },

    /** 兜底：把音频下载成本地文件再播（部分机型和 CDN 头信息不兼容时直链播不了） */
    /**
     * 微信 downloadFile 的临时文件没有扩展名，iOS 播放器会报 10003 拒播，
     * 这里复制一份带正确扩展名的文件到用户目录再播；其它端原样返回。
     */
    prepareLocalPath(tempPath, url) {
      // #ifdef MP-WEIXIN
      try {
        const m = String(url).split('?')[0].match(/\.([a-zA-Z0-9]{2,5})$/)
        const ext = m ? m[1].toLowerCase() : 'mp3'
        const dest = wx.env.USER_DATA_PATH + '/zn-audio-' + (this.track.id || 'a') + '.' + ext
        const fs = wx.getFileSystemManager()
        try {
          fs.unlinkSync(dest)
        } catch (e) {}
        fs.copyFileSync(tempPath, dest)
        return dest
      } catch (e) {
        console.warn('[audio] copy temp file failed', e)
      }
      // #endif
      return tempPath
    },

    tryDownload(autoplay) {
      const src = resolveSrc(this.track)
      if (!src || this._dlTried) return
      this._dlTried = true
      this._downloading = true
      // 这条链路一旦用过，本次运行内后续曲目直接走下载，不再白等直链超时
      this._directBroken = true
      this.stateText = '加载音频 0%'
      const token = (this._dlToken = (this._dlToken || 0) + 1)

      // App 端：下载到 _doc 缓存目录再播，绕开 Android 上直链「假播放」的问题
      if (isApp()) {
        ensureLocalAudio(
          src,
          this.track.id,
          (p) => {
            if (token !== this._dlToken || !this._alive) return
            if (!this._started) this.stateText = '加载音频 ' + p + '%'
          },
          (localPath) => {
            if (token !== this._dlToken || !this._alive) return
            this._downloading = false
            if (localPath) {
              this.useLocalFile(localPath, autoplay)
              return
            }
            this.playing = false
            this.releaseKeepScreenOn()
            this.stateText = '加载失败'
            uni.showToast({ title: '音频加载失败，请检查网络', icon: 'none' })
          }
        )
        return
      }

      const task = uni.downloadFile({
        url: src,
        success: (res) => {
          if (token !== this._dlToken) return
          this._downloading = false
          if (!res || res.statusCode !== 200 || !res.tempFilePath) {
            this.stateText = '加载失败'
            return
          }
          if (this.audio) {
            try {
              this.audio.destroy()
            } catch (e) {}
          }
          this.audio = null
          this.initAudio()
          this.audio.src = this.prepareLocalPath(res.tempFilePath, src)
          if (autoplay === false) {
            this.stateText = '轻触播放'
          } else {
            this.play()
          }
        },
        fail: (err) => {
          if (token !== this._dlToken) return
          this._downloading = false
          this.playing = false
          this.releaseKeepScreenOn()
          const msg = (err && (err.errMsg || err.message)) || ''
          console.warn('[audio] download failed', msg)
          if (/domain|\u5408\u6cd5\u57df\u540d/i.test(msg)) {
            this.stateText = '需配置域名'
            uni.showToast({ title: '请把云存储域名加入小程序合法域名', icon: 'none' })
          } else {
            this.stateText = '加载失败'
            uni.showToast({ title: '音频下载失败，请检查网络', icon: 'none' })
          }
        },
      })

      if (task && task.onProgressUpdate) {
        task.onProgressUpdate((p) => {
          if (token !== this._dlToken) return
          const v = (p && p.progress) || 0
          // 不弹遮罩，进度只静静显示在唱片中央
          if (!this._started) this.stateText = '加载音频 ' + v + '%'
        })
      }
    },

    /** App 端：换成播放器实例再播本地文件（换实例可避开 Android 的 MediaError -99） */
    useLocalFile(path, autoplay) {
      const old = this.audio
      this.audio = null
      if (old) {
        try {
          old.stop()
        } catch (e) {}
        try {
          old.destroy()
        } catch (e) {}
      }
      this.initAudio()
      this._localPath = path
      this._srcEmpty = false
      this._pathRetried = false
      this.current = 0
      // 本地绝对路径必须补 file:// ，否则 Android 播放器会当成相对地址而静默失败
      const localSrc = playableUrl(path)
      console.log('[audio] play local', localSrc)
      try {
        this.audio.src = localSrc
      } catch (e) {
        console.warn('[audio] set local src failed', e)
      }
      if (autoplay === false) {
        this.playing = false
        this.stateText = '轻触播放'
        return
      }
      this.play()
    },

    /** 载入第 i 首；autoplay 为 true 时立即播放 */
    loadTrack(i, autoplay) {
      const t = this.list[i]
      if (!t || !this.audio) return

      const src = resolveSrc(t)
      this.index = i
      this.current = 0
      this.dragValue = 0
      this.dragging = false
      this.duration = t.duration || 0
      this.stateText = src ? '轻触播放' : '未配置地址'
      this._srcEmpty = !src
      this._wantPlay = !!autoplay
      this._started = false
      this._waiting = false
      this._watchTries = 0
      this._dlTried = false
      this._downloading = false
      this._localPath = ''
      this._pathRetried = false
      this._dlToken = (this._dlToken || 0) + 1
      this.stopWatchdog()
      this.stopStallWatch()

      // 只在正在播放时才 stop：App 端对未开始播放的实例调 stop 可能中断后续 src 加载
      if (this.playing) {
        try {
          this.audio.stop()
        } catch (e) {}
      }
      this.playing = false
      if (!src) {
        this.releaseKeepScreenOn()
        return
      }

      // 本次运行内直链已确认不可播：直接走下载再播，避免每首白等 3.5 秒
      if (this._directBroken) {
        this.stateText = '加载音频 0%'
        this.tryDownload(autoplay)
        return
      }

      try {
        this.audio.src = src
      } catch (e) {
        console.warn('[audio] set src failed', e)
      }
      if (autoplay) this.play()
    },

    play() {
      if (this._downloading) return
      if (this._srcEmpty) {
        uni.showToast({ title: '请在 common/audio-list.js 填入音频地址', icon: 'none' })
        return
      }
      if (!this.audio) return
      // 新换的曲目重新计一次自动重试机会
      this._wantPlay = true
      this._waiting = false
      this._watchTries = 0
      // 已播到结尾时从头开始
      if (this.duration && this.current >= this.duration - 0.5) {
        this.audio.seek(0)
        this.current = 0
      }
      this.audio.play()
      this.playing = true
      this.stateText = '播放中'
      this.keepScreenOn()
      this.startWatchdog()
      this.startStallWatch()
    },

    /* 播放看门狗：3.5 秒内既没开始播也没报错，直接转下载播放 */
    startWatchdog() {
      this.stopWatchdog()
      this._watch = setTimeout(() => {
        this._watch = null
        if (this._started || !this._wantPlay) return
        // 正在缓冲就再给它一轮时间（大文件首包可能较慢），不要误切下载
        if (this._waiting && this._watchTries < 1) {
          this._watchTries += 1
          this.stateText = '缓冲中'
          this.startWatchdog()
          return
        }
        const src = resolveSrc(this.track)
        if (src && !this._dlTried) {
          this.tryDownload()
        } else {
          this.playing = false
          this.stateText = '未能播放'
          this.releaseKeepScreenOn()
        }
      }, 8000)
    },

    stopWatchdog() {
      if (this._watch) {
        clearTimeout(this._watch)
        this._watch = null
      }
    },

    /**
     * 假播放检测（主要针对 Android 原生包）：
     * 部分 CDN 直链能读到时长、onPlay 也触发了，但进度永远停在 0.x 秒。
     * 播了 8 秒还不到 1.2 秒，就判定为卡死，转本地缓存播放。
     */
    startStallWatch() {
      this.stopStallWatch()
      if (this._dlTried || this._localPath) return
      this._stallTimer = setTimeout(() => {
        this._stallTimer = null
        if (!this._alive || !this.playing || this._dlTried) return
        const t = (this.audio && this.audio.currentTime) || 0
        if (t < 1.2) {
          this.stateText = '正在转本地播放'
          this.tryDownload(true)
        }
      }, 8000)
    },

    stopStallWatch() {
      if (this._stallTimer) {
        clearTimeout(this._stallTimer)
        this._stallTimer = null
      }
    },

    pause() {
      if (!this.audio) return
      this._wantPlay = false
      this.stopStallWatch()
      this.audio.pause()
      this.playing = false
      this.stateText = '已暂停'
      this.releaseKeepScreenOn()
    },

    toggle() {
      if (this._downloading) {
        uni.showToast({ title: '正在加载音频，请稍候', icon: 'none' })
        return
      }
      if (this.playing) this.pause()
      else this.play()
    },

    pick(i) {
      this.showList = false
      if (i === this.index) {
        this.toggle()
        return
      }
      this.loadTrack(i, true)
    },

    next() {
      const wasPlaying = this.playing
      const i = (this.index + 1) % this.list.length
      this.loadTrack(i, wasPlaying)
    },

    prev() {
      // 播放超过 5 秒先回到本首开头，否则切上一首
      if (this.current > 5 && this.audio) {
        this.audio.seek(0)
        this.current = 0
        return
      }
      const wasPlaying = this.playing
      const i = (this.index - 1 + this.list.length) % this.list.length
      this.loadTrack(i, wasPlaying)
    },

    onEnded() {
      this.stopStallWatch()
      if (this.loop === 'single' && this.audio) {
        this.audio.seek(0)
        this.current = 0
        this.audio.play()
        return
      }
      const wasPlaying = this.playing
      const i = (this.index + 1) % this.list.length
      this.loadTrack(i, wasPlaying)
    },

    toggleLoop() {
      this.loop = this.loop === 'single' ? 'list' : 'single'
    },

    /* ---------- 进度拖动 ---------- */
    onSeekChanging(e) {
      this.dragging = true
      this.dragValue = Math.floor(e.detail.value)
    },

    onSeekChange(e) {
      const v = Number(e.detail.value) || 0
      this.dragging = false
      this.dragValue = v
      this.current = v
      if (this.audio) this.audio.seek(v)
      if (!this.playing) this.stateText = this._srcEmpty ? '未配置地址' : '已暂停'
    },

    /* ---------- 常亮控制 ---------- */
    keepScreenOn() {
      if (this._keepOn) return
      this._keepOn = true
      // #ifdef MP-WEIXIN || APP-PLUS
      uni.setKeepScreenOn && uni.setKeepScreenOn({ keepScreenOn: true })
      // #endif
      // #ifdef APP-PLUS
      if (typeof plus !== 'undefined' && plus.screen && plus.screen.setKeepScreenOn) {
        plus.screen.setKeepScreenOn(true)
      }
      // #endif
    },

    releaseKeepScreenOn() {
      if (!this._keepOn) return
      this._keepOn = false
      // #ifdef MP-WEIXIN || APP-PLUS
      uni.setKeepScreenOn && uni.setKeepScreenOn({ keepScreenOn: false })
      // #endif
      // #ifdef APP-PLUS
      if (typeof plus !== 'undefined' && plus.screen && plus.screen.setKeepScreenOn) {
        plus.screen.setKeepScreenOn(false)
      }
      // #endif
    },
  },
}
</script>

<style>
/* ===== 整体：与计时页同一套宣纸→陶土渐变 ===== */
.page {
  position: relative;
  height: 100vh;
  min-height: 100vh;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: linear-gradient(
    180deg,
    #faf7f1 0%,
    #f9f4ea 30%,
    #f2ece0 56%,
    #ede4d4 78%,
    #e6dbC6 100%
  );
}

.bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 62vh;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
}

.glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(52rpx);
  opacity: 0.45;
}

.glow-a {
  width: 480rpx;
  height: 480rpx;
  top: -220rpx;
  left: -160rpx;
  background: radial-gradient(circle, #f7efe0 0%, rgba(247, 239, 224, 0) 70%);
}

.glow-b {
  width: 540rpx;
  height: 540rpx;
  top: -170rpx;
  right: -220rpx;
  background: radial-gradient(circle, #ecd9c3 0%, rgba(236, 217, 195, 0) 70%);
}

.zone {
  position: relative;
  z-index: 1;
  width: 100%;
  box-sizing: border-box;
  flex: 0 0 auto;
}

/* ① 标题 */
.zone-header {
  padding: 26rpx 44rpx 8rpx;
  text-align: center;
}

.brand {
  font-size: 36rpx;
  font-weight: 600;
  color: #4a3527;
  letter-spacing: 10rpx;
}

.sub {
  margin-top: 12rpx;
  font-size: 22rpx;
  color: #a08a74;
  letter-spacing: 3rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sub-dot {
  margin: 0 14rpx;
  color: #b67853;
  font-weight: 700;
}

/* ② 唱片区：吸收剩余高度并居中 */
.zone-stage {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 14rpx 0 10rpx;
}

.disc {
  position: relative;
  width: 400rpx;
  height: 400rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at 34% 28%, #dcb190 0%, #c1855f 42%, #a2603a 100%);
  box-shadow: 0 24rpx 52rpx rgba(162, 96, 58, 0.26), 0 0 0 2rpx rgba(255, 247, 236, 0.4) inset;
  overflow: hidden;
  transition: box-shadow 0.4s ease;
}

.disc.is-playing {
  box-shadow: 0 24rpx 60rpx rgba(162, 96, 58, 0.34), 0 0 0 2rpx rgba(255, 247, 236, 0.55) inset;
}

/* 细微纹路环：播放时缓慢反向旋转，给出「在走」的暗示 */
.disc-ring {
  position: absolute;
  top: 42rpx;
  left: 42rpx;
  right: 42rpx;
  bottom: 42rpx;
  border-radius: 50%;
  border: 2rpx dashed rgba(255, 248, 238, 0.26);
}

.disc.is-playing .disc-ring {
  animation: ring-spin 26s linear infinite;
}

@keyframes ring-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* 高光：播放时缓慢旋转 */
.disc-sheen {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border-radius: 50%;
  background: linear-gradient(115deg, rgba(255, 255, 255, 0.26) 0%, rgba(255, 255, 255, 0) 46%);
}

.disc.is-playing .disc-sheen {
  animation: sheen-spin 18s linear infinite;
}

@keyframes sheen-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.disc-inner {
  position: relative;
  z-index: 1;
  width: 65%;
  height: 65%;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(253, 248, 238, 0.94);
  box-shadow: 0 6rpx 18rpx rgba(122, 70, 40, 0.18) inset;
}

.disc-time {
  font-family: 'DIN Alternate', 'SF Pro Display', Menlo, monospace;
  font-size: 50rpx;
  font-weight: 300;
  line-height: 1.1;
  color: #4a3527;
  letter-spacing: 2rpx;
}

.disc-state {
  margin-top: 10rpx;
  font-size: 20rpx;
  color: #8a7563;
  letter-spacing: 3rpx;
}

/* ③ 当前曲目 */
.zone-info {
  padding: 4rpx 44rpx 2rpx;
  text-align: center;
}

.track-title {
  font-size: 30rpx;
  font-weight: 500;
  color: #4a3527;
  letter-spacing: 1rpx;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.track-sub {
  margin-top: 8rpx;
  font-size: 21rpx;
  color: #a08a74;
  letter-spacing: 2rpx;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ④ 进度 */
.zone-progress {
  padding: 10rpx 36rpx 0;
}

.slider {
  margin: 0 8rpx;
}

.times {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12rpx;
  font-size: 20rpx;
  color: #8a7563;
  font-family: 'DIN Alternate', Menlo, monospace;
}

/* ⑤ 控制 */
.zone-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16rpx 0 6rpx;
}

.ctrl {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}

.ctrl.small {
  width: 80rpx;
  height: 80rpx;
  margin: 0 44rpx;
  color: #a2603a;
  background: rgba(255, 250, 240, 0.8);
  box-shadow: 0 8rpx 20rpx rgba(182, 120, 83, 0.1), 0 0 0 2rpx rgba(255, 252, 244, 0.9) inset;
}

.ctrl.main {
  width: 120rpx;
  height: 120rpx;
  background: linear-gradient(135deg, #c1855f, #a2603a);
  box-shadow: 0 16rpx 34rpx rgba(162, 96, 58, 0.32);
}

.ctrl.small:active,
.ctrl.main:active {
  opacity: 0.86;
}

/* 图标全部用 CSS 画，保证各端一致 */
.bar-v {
  width: 8rpx;
  height: 34rpx;
  border-radius: 5rpx;
  background: currentColor;
}

.tri-l {
  width: 0;
  height: 0;
  border-top: 15rpx solid transparent;
  border-bottom: 15rpx solid transparent;
  border-right: 20rpx solid currentColor;
}

.tri-r {
  width: 0;
  height: 0;
  border-top: 15rpx solid transparent;
  border-bottom: 15rpx solid transparent;
  border-left: 20rpx solid currentColor;
}

.ico-prev {
  display: flex;
  align-items: center;
}

.ico-prev .bar-v {
  height: 26rpx;
  margin-right: 6rpx;
}

.ico-prev .tri-l {
  border-top-width: 13rpx;
  border-bottom-width: 13rpx;
  border-right-width: 18rpx;
}

.ico-next {
  display: flex;
  align-items: center;
}

.ico-next .bar-v {
  height: 26rpx;
  margin-left: 6rpx;
}

.ico-next .tri-r {
  border-top-width: 13rpx;
  border-bottom-width: 13rpx;
  border-left-width: 18rpx;
}

.ico-play {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fdf9f2;
  padding-left: 8rpx;
}

.ico-play .tri-r {
  border-top-width: 22rpx;
  border-bottom-width: 22rpx;
  border-left-width: 32rpx;
}

.ico-pause {
  display: flex;
  align-items: center;
  color: #fdf9f2;
}

.ico-pause .bar-v {
  width: 9rpx;
  height: 40rpx;
  margin: 0 5rpx;
}

/* ⑥ 循环模式 + 列表入口 */
.zone-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8rpx 40rpx calc(34rpx + constant(safe-area-inset-bottom));
  padding-bottom: calc(34rpx + env(safe-area-inset-bottom));
}

.bar-btn {
  display: flex;
  align-items: center;
  margin: 0 10rpx;
  padding: 10rpx 26rpx;
  border-radius: 999rpx;
  font-size: 21rpx;
  color: #7a6552;
  letter-spacing: 2rpx;
  background: rgba(255, 250, 240, 0.72);
  box-shadow: 0 4rpx 14rpx rgba(182, 120, 83, 0.06), 0 0 0 2rpx rgba(255, 252, 244, 0.9) inset;
}

.bar-btn:active {
  opacity: 0.82;
}

.ico-list {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 20rpx;
  margin-right: 10rpx;
}

.ico-list .line {
  width: 22rpx;
  height: 3rpx;
  border-radius: 2rpx;
  background: #a2603a;
}

/* 播放列表抽屉 */
.mask {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 20;
  display: flex;
  align-items: flex-end;
  background: rgba(58, 42, 30, 0.36);
  backdrop-filter: blur(6px);
}

.sheet {
  width: 100%;
  max-height: 68vh;
  padding: 30rpx 36rpx calc(28rpx + constant(safe-area-inset-bottom));
  padding-bottom: calc(28rpx + env(safe-area-inset-bottom));
  box-sizing: border-box;
  border-radius: 40rpx 40rpx 0 0;
  background: #fdf8ee;
  display: flex;
  flex-direction: column;
  animation: sheet-up 0.24s ease-out;
}

@keyframes sheet-up {
  from {
    transform: translateY(40rpx);
    opacity: 0.6;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.sheet-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 6rpx 16rpx;
}

.sheet-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #4a3527;
  letter-spacing: 2rpx;
}

.sheet-close {
  font-size: 24rpx;
  color: #a08a74;
  letter-spacing: 1rpx;
  padding: 12rpx 6rpx 12rpx 24rpx;
}

.sheet-list {
  flex: 1 1 auto;
  min-height: 0;
  max-height: 52vh;
}

.item {
  display: flex;
  align-items: center;
  margin-bottom: 12rpx;
  padding: 16rpx 20rpx;
  border-radius: 24rpx;
  background: rgba(255, 250, 240, 0.72);
  box-shadow: 0 0 0 2rpx rgba(236, 222, 202, 0.9) inset;
}

.item.is-current {
  background: rgba(253, 240, 224, 0.95);
  box-shadow: 0 8rpx 20rpx rgba(182, 120, 83, 0.12), 0 0 0 2rpx rgba(182, 120, 83, 0.3) inset;
}

.item:active {
  opacity: 0.86;
}

.item-no {
  flex: none;
  width: 54rpx;
  height: 54rpx;
  margin-right: 18rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 21rpx;
  color: #8a7563;
  background: rgba(214, 186, 156, 0.34);
}

.item.is-current .item-no {
  color: #fdf9f2;
  background: linear-gradient(135deg, #c1855f, #a2603a);
}

.item-text {
  flex: 1;
  min-width: 0;
  overflow: hidden;
}

.item-title {
  font-size: 26rpx;
  color: #4a3527;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.item-sub {
  margin-top: 4rpx;
  font-size: 20rpx;
  color: #a08a74;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.item-dur {
  flex: none;
  margin-left: 14rpx;
  font-size: 20rpx;
  color: #8a7563;
  font-family: 'DIN Alternate', Menlo, monospace;
}

/* 播放中的跳动小柱 */
.wave {
  display: flex;
  align-items: flex-end;
  height: 24rpx;
}

.w {
  width: 5rpx;
  margin-right: 3rpx;
  border-radius: 3rpx;
  background: #fdf9f2;
  animation: wave 1s ease-in-out infinite;
}

.w2 {
  animation-delay: 0.22s;
}

.w3 {
  animation-delay: 0.44s;
}

@keyframes wave {
  0%,
  100% {
    height: 9rpx;
  }
  50% {
    height: 22rpx;
  }
}

.tip {
  margin-top: 18rpx;
  padding-bottom: 8rpx;
  text-align: center;
  font-size: 20rpx;
  color: #97816d;
  letter-spacing: 1rpx;
}
</style>