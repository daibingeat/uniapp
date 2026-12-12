<template>
  <view class="page">
    <view class="bg">
      <view class="glow glow-a"></view>
      <view class="glow glow-b"></view>
    </view>

    <view class="head">
      <text class="head-line">听一段，把心放下来</text>
    </view>

    <view class="main">
    <!-- 唱片：一张纸，而不是一块色 -->
      <view class="zone stage">
        <view class="disc" :class="{ 'is-playing': playing }" :style="discStyle">
          <view class="disc-ring"></view>
          <view class="disc-inner">
            <text class="disc-time">{{ currentText }}</text>
            <text class="disc-state">{{ stateText }}</text>
          </view>
        </view>
      </view>

      <view class="info">
        <text class="track-title">{{ track.title }}</text>
        <text class="track-sub">{{ track.sub }}</text>
      </view>

      <!-- 进度 -->
      <view class="progress">
        <slider
          class="slider"
          :value="sliderValue"
          :max="sliderMax"
          :step="1"
          activeColor="#b67853"
          backgroundColor="#ede1cf"
          block-color="#c1855f"
          :block-size="18"
          @changing="onSeekChanging"
          @change="onSeekChange"
        />
        <view class="times">
          <text>{{ currentText }}</text>
          <text>{{ totalText }}</text>
        </view>
      </view>

      <!-- 控制：一枚主圆 + 两个不抢眼的切换 -->
      <view class="controls">
        <view class="ctrl ghost" @click="prev">
          <view class="ico-prev">
            <view class="bar-v"></view>
            <view class="tri-l"></view>
          </view>
        </view>
        <view class="ctrl main" hover-class="main-hover" @click="toggle">
          <view v-if="playing" class="ico-pause">
            <view class="bar-v"></view>
            <view class="bar-v"></view>
          </view>
          <view v-else class="ico-play">
            <view class="tri-r"></view>
          </view>
        </view>
        <view class="ctrl ghost" @click="next">
          <view class="ico-next">
            <view class="tri-r"></view>
            <view class="bar-v"></view>
          </view>
        </view>
      </view>

      <!-- 播完后的安定度自评：非阻塞，不影响下一首继续播放 -->
      <view v-if="rateOpen" class="rate">
        <view class="rate-head">
          <text class="rate-label">刚听完《{{ rateTrack }}》，此刻几分？</text>
          <text class="rate-close" @click="closeRate">关闭</text>
        </view>
        <view class="rate-row">
          <slider
            class="rate-slider"
            :value="rateValue"
            :min="0"
            :max="10"
            :step="1"
            activeColor="#b67853"
            backgroundColor="#ede1cf"
            block-color="#c1855f"
            :block-size="20"
            @changing="onRateSlider"
            @change="onRateSlider"
          />
          <text class="rate-score">{{ rateValue }}</text>
          <text class="rate-ok" @click="submitRate">记下</text>
        </view>
        <text class="rate-tip">0 焦躁难安 · 5 平常 · 10 通透安住</text>
      </view>

      </view>

    <view class="links">
      <text class="link" @click="toggleLoop">{{ loopText }}</text>
      <text class="link-dot">·</text>
      <text class="link" @click="openList">列表 {{ list.length }}</text>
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
              <text class="item-title">{{ item.title }}</text>
              <text class="item-sub">{{ item.sub }}</text>
            </view>
            <text class="item-dur">{{ fmt(item.duration) }}</text>
          </view>
          <text class="tip">播放期间保持屏幕常亮 · 音量建议 30%</text>
        </scroll-view>
      </view>
    </view>
  </view>
</template>

<script>
import { AUDIO_LIST, resolveSrc } from '../../common/audio-list.js'
import { isApp, ensureLocalAudio, playableUrl, toLocalUrl } from '../../common/app-audio.js'
import { createPlayer } from '../../common/audio-player.js'
import { addPractice, patchLogMood, setLive, clearLive } from '../../common/practice-log.js'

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
      /* 播完后的安定度自评（0–10，非阻塞） */
      rateOpen: false,
      rateValue: 5,
      rateTrack: '',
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
      // 自评条出现时页面多出一块高度，唱片同步收缩，短屏不挤爆
      const s = Math.round(this.discSize * (this.rateOpen ? 0.8 : 1))
      return 'width:' + s + 'px;height:' + s + 'px'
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
    this._sessStart = 0 // 本次连续播放会话的开始时间戳（跟练时长记录用）
    // 唱片按窗口尺寸收缩，短屏（含导航栏占位）下也不会撑破页面
    const info = uni.getSystemInfoSync()
    const w = info.windowWidth || 375
    const h = info.windowHeight || 667
    this.discSize = Math.round(Math.min(w * 0.66, h * 0.42, 250))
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
    this.settleSession()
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
      // 换实例前先收尾：小程序端后台音频是全局单例，destroy 只解绑 + 停止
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

      const player = createPlayer()
      this.audio = player
      // 后台音频大文件首包更慢，看门狗放宽，避免误判为「播不了」而白下载整首
      this._waitMs = player.background ? 15000 : 8000

      player.on('canplay', () => {
        this._waiting = false
        if (player.duration > 0) this.duration = player.duration
        // 还没真正开始播（App 端刚设完 src 立刻 play 常被忽略），这里补一次
        if (this._wantPlay && !this._started) player.play()
      })

      player.on('play', () => {
        this._started = true
        this._waiting = false
        this.stopWatchdog()
        this.playing = true
        if (!this._sessStart) this._sessStart = Date.now()
        // 进行中会话：统计页据此在 24 小时圆环上实时显示跟练
        if (this._sessStart) setLive({ type: 'audio', start: this._sessStart, base: 0, running: true })
        this.stateText = '播放中'
        this.keepScreenOn()
      })

      player.on('pause', () => {
        this.settleSession()
        this.playing = false
        this.stateText = '已暂停'
        this.releaseKeepScreenOn()
      })

      // stop 只由本页调用（切歌 / 退出），不在这里改播放状态，避免切歌时状态错乱
      player.on('stop', () => {
        if (this.playing) this.keepScreenOn()
        else this.releaseKeepScreenOn()
      })

      player.on('waiting', () => {
        // 在缓冲说明播放器已经开始拉流，不能当“没反应”处理
        this._waiting = true
        this.stateText = '缓冲中'
      })

      player.on('timeupdate', () => {
        this._started = true
        this._waiting = false
        this.stopWatchdog()
        this.current = player.currentTime || 0
        if (player.duration > 0) this.duration = player.duration
        if (this.current > 1.2) this.stopStallWatch()
        if (this.stateText === '缓冲中') this.stateText = '播放中'
      })

      player.on('ended', () => this.onEnded())

      player.on('error', (e) => this.onAudioError(e))

      // 锁屏 / 通知栏的上一首、下一首（仅小程序后台音频支持）
      player.on('prev', () => this.prev())
      player.on('next', () => this.next())
    },

    /** 把当前曲目信息交给播放器（小程序锁屏/通知栏要显示标题） */
    loadMeta() {
      const t = this.track || {}
      if (!this.audio || !this.audio.setMeta) return
      this.audio.setMeta({
        title: t.title || '正念音频',
        epname: t.sub || '',
        singer: '正念时钟',
        coverImgUrl: '',
      })
    },

    /** 结算本次连续播放会话：写入跟练记录（暂停/切歌/退出时调用，暂停期不计） */
    settleSession() {
      if (!this._sessStart) return null
      const start = this._sessStart
      const dur = Date.now() - start
      this._sessStart = 0
      const rids = addPractice('audio', start, dur)
      clearLive('audio')
      return rids && rids.length ? { rids, dur } : null
    },

    /** 播放器报错：首次失败自动重建播放器重试一次，仍失败则把错误码显示出来 */
    onAudioError(e) {
      this.settleSession()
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
      this.settleSession() // 直链转下载：旧会话（含假播放）先结算，下载等待不计入时长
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
          this.initAudio()
          this.loadMeta()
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
      this.settleSession()
      this.initAudio()
      this.loadMeta()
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
      this.settleSession() // 切歌先结算上一首的播放时长
      const t = this.list[i]
      if (!t || !this.audio) return

      const src = resolveSrc(t)
      this.index = i
      this.loadMeta()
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
      }, this._waitMs || 8000)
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
      }, this._waitMs || 8000)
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
      this.settleSession()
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
      const done = this.settleSession()
      this.stopStallWatch()
      // 自然播完才邀请自评：单曲循环不打断，短的碎片会话（<1 分钟）也不问
      if (done && done.dur >= 60000 && this.loop !== 'single') {
        this.openRate(done.rids, this.track.title)
      }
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

    /* ---------- 播后自评 ---------- */
    openRate(rids, title) {
      this._rateRids = rids || []
      this.rateTrack = title || ''
      this.rateOpen = true
    },

    onRateSlider(e) {
      const v = Math.round(Number(e && e.detail ? e.detail.value : this.rateValue))
      if (Number.isFinite(v)) this.rateValue = Math.max(0, Math.min(10, v))
    },

    submitRate() {
      const score = Math.max(0, Math.min(10, Math.round(Number(this.rateValue) || 0)))
      patchLogMood(this._rateRids, score)
      this._rateRids = []
      this.rateOpen = false
      uni.showToast({ title: '已记下 ' + score + ' 分', icon: 'none' })
    },

    closeRate() {
      this._rateRids = []
      this.rateOpen = false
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
      // 小程序端已改用后台音频：锁屏也能继续播，不再强制亮屏（省电，也才锁得住屏）
      // #ifdef MP-WEIXIN
      return
      // #endif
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
/* ===== 与「此刻」同一套纸感 ===== */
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
    #f9f4ea 34%,
    #f2ece0 62%,
    #ece2d2 84%,
    #e6dbc6 100%
  );
}

.bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 58vh;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
}

.glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(54rpx);
  opacity: 0.42;
}

.glow-a {
  width: 460rpx;
  height: 460rpx;
  left: -120rpx;
  top: -120rpx;
  background: #f3e6cf;
}

.glow-b {
  width: 420rpx;
  height: 420rpx;
  right: -140rpx;
  top: 120rpx;
  background: #e8d2bb;
}

.zone {
  position: relative;
  z-index: 1;
}

.head {
  position: relative;
  z-index: 1;
  padding: 34rpx 44rpx 0;
  text-align: center;
}

.head-line {
  font-size: 24rpx;
  color: #9a7f68;
  letter-spacing: 3rpx;
}

/* 唱片区：与曲名、进度、控制一起作为一组居中 */
.main {
  position: relative;
  z-index: 1;
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.stage {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
}

.disc {
  position: relative;
  width: 400rpx;
  height: 400rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at 50% 40%, #fdf8ee 0%, #f6ecdc 60%, #ecdcc7 100%);
  box-shadow: 0 20rpx 52rpx rgba(166, 112, 74, 0.16), 0 0 0 2rpx rgba(255, 255, 255, 0.7) inset;
  transition: box-shadow 0.4s ease;
}

.disc.is-playing {
  box-shadow: 0 24rpx 60rpx rgba(166, 112, 74, 0.2), 0 0 0 2rpx rgba(255, 255, 255, 0.8) inset;
}

/* 一圈细虚线：播放时慢慢转，只给一点「在走」的暗示 */
.disc-ring {
  position: absolute;
  top: 34rpx;
  right: 34rpx;
  bottom: 34rpx;
  left: 34rpx;
  border-radius: 50%;
  border: 2rpx dashed rgba(182, 120, 83, 0.22);
}

.disc.is-playing .disc-ring {
  animation: ring-spin 28s linear infinite;
}

@keyframes ring-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.disc-inner {
  position: relative;
  width: 62%;
  height: 62%;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.disc-time {
  font-family: 'DIN Alternate', 'SF Pro Display', Menlo, monospace;
  font-size: 52rpx;
  font-weight: 300;
  line-height: 1.1;
  color: #4a3527;
  letter-spacing: 2rpx;
}

.disc-state {
  margin-top: 10rpx;
  font-size: 19rpx;
  color: #9a7f68;
  letter-spacing: 3rpx;
}

/* 曲目 */
.info {
  position: relative;
  z-index: 1;
  margin-top: 26rpx;
  padding: 0 44rpx;
  text-align: center;
}

.track-title {
  display: block;
  font-size: 31rpx;
  color: #5c4a3a;
  letter-spacing: 1rpx;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.track-sub {
  display: block;
  margin-top: 8rpx;
  font-size: 19rpx;
  color: #8a7058;
  letter-spacing: 2rpx;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 播后自评：一条浅纸，不挡内容 */
.rate {
  position: relative;
  z-index: 1;
  margin: 36rpx 34rpx 0;
  padding: 16rpx 22rpx 12rpx;
  border-radius: 24rpx;
  background: rgba(255, 250, 240, 0.62);
  border: 2rpx solid rgba(255, 252, 244, 0.9);
}

.rate-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.rate-label {
  flex: 1;
  min-width: 0;
  font-size: 20rpx;
  color: #7c6553;
  letter-spacing: 1rpx;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.rate-close {
  flex: 0 0 auto;
  margin-left: 16rpx;
  font-size: 19rpx;
  color: #a58d76;
}

.rate-row {
  display: flex;
  align-items: center;
  margin-top: 4rpx;
}

.rate-score {
  flex: 0 0 auto;
  min-width: 44rpx;
  margin-left: 4rpx;
  text-align: center;
  font-family: 'DIN Alternate', Menlo, monospace;
  font-size: 34rpx;
  color: #8c4f2c;
}

.rate-slider {
  flex: 1;
  margin: 0 10rpx;
}

.rate-ok {
  flex: 0 0 auto;
  margin-left: 12rpx;
  padding: 9rpx 22rpx;
  border-radius: 999rpx;
  font-size: 20rpx;
  color: #fdf8ee;
  letter-spacing: 1rpx;
  background: linear-gradient(135deg, #c1855f, #a9643d);
}

.rate-tip {
  display: block;
  margin-top: 4rpx;
  text-align: center;
  font-size: 18rpx;
  color: #8a7058;
  letter-spacing: 1rpx;
}

/* 进度 */
.progress {
  position: relative;
  z-index: 1;
  margin-top: 22rpx;
  padding: 0 40rpx;
}

.slider {
  margin: 0 8rpx;
}

.times {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12rpx;
  font-size: 18rpx;
  color: #9a7f68;
  font-family: 'DIN Alternate', Menlo, monospace;
}

/* 控制 */
.controls {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 26rpx 0 10rpx;
}

.ctrl {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}

.ctrl.ghost {
  width: 96rpx;
  height: 96rpx;
  margin: 0 34rpx;
  color: #7c6553;
}

.ctrl.main {
  width: 118rpx;
  height: 118rpx;
  background: linear-gradient(135deg, #c1855f, #a9643d);
  box-shadow: 0 12rpx 28rpx rgba(168, 100, 61, 0.24);
}

.main-hover {
  opacity: 0.9;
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
  height: 32rpx;
  margin-right: 6rpx;
}

.ico-prev .tri-l {
  border-top-width: 12rpx;
  border-bottom-width: 12rpx;
  border-right-width: 19rpx;
}

.ico-next {
  display: flex;
  align-items: center;
}

.ico-next .bar-v {
  height: 32rpx;
  margin-left: 6rpx;
}

.ico-next .tri-r {
  border-top-width: 12rpx;
  border-bottom-width: 12rpx;
  border-left-width: 19rpx;
}

.ico-play {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fdf8ee;
  padding-left: 8rpx;
}

.ico-play .tri-r {
  border-top-width: 22rpx;
  border-bottom-width: 22rpx;
  border-left-width: 30rpx;
}

.ico-pause {
  display: flex;
  align-items: center;
  color: #fdf8ee;
}

.ico-pause .bar-v {
  width: 9rpx;
  height: 38rpx;
  margin: 0 5rpx;
}

/* 循环 + 列表：两行小字 */
.links {
  flex: 0 0 auto;
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10rpx 40rpx calc(30rpx + env(safe-area-inset-bottom));
}

.link {
  padding: 6rpx 10rpx;
  font-size: 20rpx;
  color: #8a7058;
  letter-spacing: 2rpx;
}

.link-dot {
  font-size: 18rpx;
  color: #c9b7a2;
}

/* 列表抽屉 */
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
  padding: 34rpx 40rpx calc(28rpx + env(safe-area-inset-bottom));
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
  padding: 0 4rpx 18rpx;
}

.sheet-title {
  font-size: 29rpx;
  color: #6a5344;
  letter-spacing: 2rpx;
}

.sheet-close {
  font-size: 22rpx;
  color: #a58d76;
  letter-spacing: 1rpx;
  padding: 10rpx 4rpx 10rpx 24rpx;
}

.sheet-list {
  flex: 1 1 auto;
  min-height: 0;
  max-height: 52vh;
}

.item {
  display: flex;
  align-items: center;
  padding: 20rpx 4rpx;
  border-bottom: 2rpx solid rgba(182, 120, 83, 0.1);
}

.item:active {
  opacity: 0.8;
}

.item-no {
  flex: none;
  width: 48rpx;
  height: 48rpx;
  margin-right: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'DIN Alternate', Menlo, monospace;
  font-size: 19rpx;
  color: #b3a08c;
}

.item.is-current .item-no {
  color: #8c4f2c;
}

.item-text {
  flex: 1;
  min-width: 0;
  overflow: hidden;
}

.item-title {
  display: block;
  font-size: 25rpx;
  color: #6a5344;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.item.is-current .item-title {
  color: #8c4f2c;
}

.item-sub {
  display: block;
  margin-top: 4rpx;
  font-size: 18rpx;
  color: #a58d76;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.item-dur {
  flex: none;
  margin-left: 14rpx;
  font-size: 18rpx;
  color: #b3a08c;
  font-family: 'DIN Alternate', Menlo, monospace;
}

/* 播放中的跳动小柱 */
.wave {
  display: flex;
  align-items: flex-end;
  height: 22rpx;
}

.w {
  width: 5rpx;
  margin-right: 3rpx;
  border-radius: 3rpx;
  background: #b67853;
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
    height: 8rpx;
  }
  50% {
    height: 20rpx;
  }
}

.tip {
  display: block;
  margin-top: 18rpx;
  padding-bottom: 8rpx;
  text-align: center;
  font-size: 18rpx;
  color: #b3a08c;
  letter-spacing: 1rpx;
}
</style>