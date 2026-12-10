<template>
  <view class="page">
    <!-- 顶部柔和装饰弧光（仅作背景，不参与布局） -->
    <view class="bg">
      <view class="glow glow-a"></view>
      <view class="glow glow-b"></view>
    </view>

<!-- ① 标题区 -->
    <view class="zone zone-header">
      <view class="header-row">
        <view class="header-side"></view>
        <view class="header-main">
          <view class="brand">正念时钟</view>
          <view class="sub">
            <text class="sub-leaf">·</text>
            <text>改变从心开始</text>
            <text class="sub-leaf">·</text>
          </view>
        </view>
        <view class="header-side header-right">
          <view class="audio-entry" @click="goAudio">
            <view class="eq">
              <view class="eq-bar eq-1"></view>
              <view class="eq-bar eq-2"></view>
              <view class="eq-bar eq-3"></view>
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- ② 大周期柱状图 -->
    <view class="zone zone-cycle">
      <view class="cycle-card">
        <view class="cycle-head">
          <text class="cycle-title">完整周期 · {{ cycleMin }} 分钟</text>
          <text class="cycle-meta">已完成 {{ doneMinutes }} / {{ cycleMin }}</text>
        </view>
        <view class="bars">
          <view
            v-for="(seg, i) in segs"
            :key="i"
            class="bar"
            :class="[seg.status, seg.status === 'done' ? 'bar-' + seg.mood : '']"
            :style="{ flexGrow: seg.min }"
          >
            <view
              v-if="seg.status !== 'done'"
              class="bar-fill"
              :class="seg.status === 'current' ? 'fill-running' : ''"
              :style="{ width: (seg.status === 'current' ? currentProgress : 0) + '%' }"
            ></view>
            <view v-if="seg.status === 'done'" class="bar-face">
              <view class="face small" :class="'mood-' + seg.mood">
                <view class="brow brow-l"></view>
                <view class="brow brow-r"></view>
                <view class="eye eye-l"></view>
                <view class="eye eye-r"></view>
                <view class="mouth"></view>
              </view>
            </view>
          </view>
        </view>
        <view class="cycle-foot">
          <text class="foot-item">{{ footText }}</text>
          <text v-if="segments.length > 0" class="foot-stat">高兴 {{ stat.happy }} · 平静 {{ stat.calm }} · 焦躁 {{ stat.anxious }}</text>
        </view>
      </view>
    </view>

    <!-- ③ 计时圆环（占据中段剩余空间） -->
    <view class="zone zone-timer">
      <view class="dial-wrap">
        <canvas type="2d" id="dial" class="dial-canvas"></canvas>
        <view class="dial-center" @click="onTapDial">
          <view class="time" :class="{ 'is-running': running }">{{ timeText }}</view>
          <view class="state">{{ stateText }}</view>
        </view>
      </view>
    </view>

    <!-- ④ 大周期 / 每段时长 选择 -->
    <view class="zone zone-picker">
      <view class="pick-row">
        <text class="pick-label">大周期</text>
        <view class="pick-chips">
          <view
            v-for="c in cycles"
            :key="c"
            class="chip"
            :class="{ 'is-active': c === cycleMin }"
            @click="onPickCycle(c)"
          >{{ c }} 分钟</view>
        </view>
      </view>
      <view class="pick-row">
        <text class="pick-label">每段</text>
        <view class="pick-chips">
          <view
            v-for="item in presets"
            :key="item.min"
            class="chip"
            :class="{ 'is-active': item.min === durationMin }"
            @click="onPickPreset(item.min)"
          >{{ item.label }}</view>
        </view>
      </view>
      <view class="hint">放松肩膀 · 缓慢呼吸 · 只关注当下</view>
    </view>

    <!-- ⑤ 底部操作栏 -->
    <view class="zone zone-actions">
      <button class="btn ghost" @click="onReset">重开周期</button>
      <button class="btn primary" @click="onToggle">{{ btnText }}</button>
    </view>

    <!-- 每段结束的心情选择 -->
    <view v-if="showMood" class="mask">
      <view class="sheet">
        <view class="sheet-title">这一段，感觉如何？</view>
        <view class="sheet-sub">第 {{ moodStage }} / {{ blockCount }} 段 · {{ moodStageMin }} 分钟已完成</view>
        <view class="mood-row">
          <view
            v-for="m in moods"
            :key="m.key"
            class="mood-item"
            @click="chooseMood(m.key)"
          >
            <view class="face large" :class="'mood-' + m.key">
              <view class="brow brow-l"></view>
              <view class="brow brow-r"></view>
              <view class="eye eye-l"></view>
              <view class="eye eye-r"></view>
              <view class="mouth"></view>
            </view>
            <text class="mood-label">{{ m.label }}</text>
          </view>
        </view>
        <view class="sheet-hint">选择后自动进入下一段</view>
      </view>
    </view>
  </view>
</template>

<script>
const CYCLES = [30, 60, 90]

/* 大周期对应的可选每段时长 */
const PRESETS_BY_CYCLE = {
  30: [5, 10, 15],
  60: [10, 20, 30],
  90: [10, 15, 30],
}

function presetsFor(cycleMin) {
  const mins = PRESETS_BY_CYCLE[cycleMin] || [10, 20, 30]
  return mins.map((m) => ({ min: m, label: m + ' 分钟' }))
}

/* 各大周期的默认每段时长 */
const DEFAULT_MIN_BY_CYCLE = {
  30: 5,
  60: 10,
  90: 15,
}

const MOODS = [
  { key: 'happy', label: '高兴' },
  { key: 'calm', label: '平静' },
  { key: 'anxious', label: '焦躁' },
]

const DEFAULT_CYCLE = 60

function pad(n) {
  return n < 10 ? '0' + n : String(n)
}

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60)
  const s = totalSeconds % 60
  return pad(m) + ':' + pad(s)
}

export default {
  data() {
    const initPresets = presetsFor(DEFAULT_CYCLE)
    const initMin = DEFAULT_MIN_BY_CYCLE[DEFAULT_CYCLE]
    return {
      presets: initPresets,
      cycles: CYCLES,
      moods: MOODS,
      cycleMin: DEFAULT_CYCLE,
      durationMin: initMin,
      blockCount: DEFAULT_CYCLE / initMin,
      plan: [],
      lastBlockMin: initMin,
      footText: '',
      remaining: initMin * 60,
      timeText: formatTime(initMin * 60),
      running: false,
      stateText: '轻触开始',
      btnText: '开始',
      segs: [],
      segments: [],
      doneMinutes: 0,
      stat: { happy: 0, calm: 0, anxious: 0 },
      currentProgress: 0,
      showMood: false,
      moodStage: 1,
      moodStageMin: initMin,
    }
  },

  onLoad() {
    this.duration = this.durationMin * 60 // 当前段的时长（秒）
    this.endAt = 0
    this.timer = null
    this.ctx = null
    this.size = { w: 0, h: 0 }
    this.bellStart = null
    this.bellEnd = null
    this.initBells()
    this.buildPlan()
    this.buildSegs()
    this.enterBlock(false)
    this.stateText = '轻触开始'
  },

  onReady() {
    this.initCanvas()
  },

  onShow() {
    if (!this.running) {
      this.draw(this.currentRatio())
      return
    }
    if (this.endAt - Date.now() <= 0) {
      this.onBlockDone()
      return
    }
    this.startTimer()
    this.update()
  },

  onHide() {
    this.stopTimer()
    // 后台时不保持常亮，交还系统省电策略
    this.releaseKeepScreenOn()
  },

  onUnload() {
    this.stopTimer()
    this.releaseKeepScreenOn()
    this.destroyBells()
  },

  methods: {
    /* ---------- 钟声 ---------- */
    // 开始=单声清亮，结束=两声沉厚；音频由脚本合成的磬声
    initBells() {
      if (this.bellStart) return
      try {
        this.bellStart = uni.createInnerAudioContext()
        this.bellStart.src = '/static/bell-start.wav'
        this.bellStart.obeyMuteSwitch = false
        this.bellEnd = uni.createInnerAudioContext()
        this.bellEnd.src = '/static/bell-end.wav'
        this.bellEnd.obeyMuteSwitch = false
      } catch (e) {}
    },

    playBell(which) {
      const bell = which === 'end' ? this.bellEnd : this.bellStart
      if (!bell) return
      try {
        bell.stop()
        bell.play()
      } catch (e) {}
    },

    destroyBells() {
      try {
        if (this.bellStart) this.bellStart.destroy()
        if (this.bellEnd) this.bellEnd.destroy()
      } catch (e) {}
      this.bellStart = null
      this.bellEnd = null
    },

    /* ---------- 常亮控制 ---------- */
    // 计时运行期间保持屏幕常亮：小程序用 uni.setKeepScreenOn，App 端用 plus.screen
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

    /* ---------- 周期与段计划 ---------- */
    buildPlan() {
      const list = []
      let left = this.cycleMin
      while (left > 0 && list.length < 60) {
        const m = Math.min(this.durationMin, left)
        list.push(m)
        left -= m
      }
      this.plan = list
      this.blockCount = list.length
      this.lastBlockMin = list[list.length - 1]
      this.footText =
        this.lastBlockMin === this.durationMin
          ? '本轮 ' + this.blockCount + ' 段 · 每段 ' + this.durationMin + ' 分钟'
          : '本轮 ' + this.blockCount + ' 段 · 每段 ' + this.durationMin +
            ' 分钟（末段 ' + this.lastBlockMin + ' 分钟）'
    },

    buildSegs() {
      const count = this.blockCount
      const done = this.segments.length
      const list = []
      for (let i = 0; i < count; i++) {
        if (i < done) {
          list.push({ status: 'done', mood: this.segments[i].mood, min: this.plan[i] })
        } else if (i === done) {
          list.push({ status: 'current', mood: '', min: this.plan[i] })
        } else {
          list.push({ status: 'idle', mood: '', min: this.plan[i] })
        }
      }
      const stat = { happy: 0, calm: 0, anxious: 0 }
      let doneMinutes = 0
      this.segments.forEach((item) => {
        doneMinutes += item.min
        stat[item.mood] = (stat[item.mood] || 0) + 1
      })
      this.segs = list
      this.doneMinutes = doneMinutes
      this.stat = stat
    },

    stageLabel(suffix) {
      const idx = Math.min(this.segments.length + 1, this.blockCount)
      return '第 ' + idx + ' / ' + this.blockCount + ' 段 · ' + suffix
    },

    /** 进入第 segments.length 段；autoStart 为 true 时立即开始 */
    enterBlock(autoStart) {
      const idx = this.segments.length
      if (idx >= this.blockCount) return
      const secs = this.plan[idx] * 60
      this.duration = secs
      this.remaining = secs
      this.timeText = formatTime(secs)
      this.currentProgress = 0
      this.stateText = '轻触开始'
      this.btnText = '开始'
      this.buildSegs()
      this.draw(1)
      if (autoStart) this.start()
    },

    /* ---------- 绘制 ---------- */
    initCanvas() {
      const query = uni.createSelectorQuery().in(this)
      query
        .select('#dial')
        .fields({ node: true, size: true })
        .exec((res) => {
          const item = res && res[0]
          if (!item || !item.node) return
          const info = uni.getSystemInfoSync()
          const dpr = info.pixelRatio || 2
          const node = item.node
          node.width = item.width * dpr
          node.height = item.height * dpr
          const ctx = node.getContext('2d')
          ctx.scale(dpr, dpr)
          this.ctx = ctx
          this.size = { w: item.width, h: item.height }
          this.draw(this.currentRatio())
        })
    },

    currentRatio() {
      if (!this.duration) return 0
      if (this.running && this.endAt) {
        return Math.max(0, Math.min(1, (this.endAt - Date.now()) / (this.duration * 1000)))
      }
      return Math.max(0, Math.min(1, this.remaining / this.duration))
    },

    draw(ratio) {
      const ctx = this.ctx
      if (!ctx) return
      const w = this.size.w
      const h = this.size.h
      if (!w || !h) return
      const cx = w / 2
      const cy = h / 2
      const lineWidth = Math.max(8, Math.min(w, h) * 0.048)
      const radius = Math.min(w, h) / 2 - lineWidth / 2 - 4

      ctx.clearRect(0, 0, w, h)

      // 轨道
      ctx.beginPath()
      ctx.arc(cx, cy, radius, 0, Math.PI * 2)
      ctx.lineWidth = lineWidth
      ctx.lineCap = 'round'
      ctx.strokeStyle = '#EFE7DA'
      ctx.stroke()

      const r = Math.max(0, Math.min(1, ratio))
      if (r <= 0.001) return

      // 剩余时间弧（顶部起点顺时针）
      const start = -Math.PI / 2
      const end = start + Math.PI * 2 * r
      const grad = ctx.createLinearGradient(w * 0.12, 0, w * 0.88, h)
      if (r > 0.2) {
        grad.addColorStop(0, '#D3A37E')
        grad.addColorStop(1, '#B67853')
      } else {
        grad.addColorStop(0, '#E8C9A8')
        grad.addColorStop(1, '#C77F4E')
      }

      ctx.beginPath()
      ctx.arc(cx, cy, radius, start, end)
      ctx.lineWidth = lineWidth
      ctx.strokeStyle = grad
      ctx.stroke()
    },

    /* ---------- 计时 ---------- */
    startTimer() {
      this.stopTimer()
      this.timer = setInterval(() => this.update(), 100)
    },

    stopTimer() {
      if (this.timer) {
        clearInterval(this.timer)
        this.timer = null
      }
    },

    update() {
      if (!this.running) return
      const leftMs = this.endAt - Date.now()
      if (leftMs <= 0) {
        this.onBlockDone()
        return
      }
      const ratio = leftMs / (this.duration * 1000)
      const left = Math.ceil(leftMs / 1000)
      this.draw(ratio)
      const progress = Math.round((1 - ratio) * 100)
      if (progress !== this.currentProgress) this.currentProgress = progress
      if (left !== this.remaining) {
        this.remaining = left
        this.timeText = formatTime(left)
      }
    },

    onToggle() {
      if (this.showMood) return
      if (this.running) {
        this.pause()
      } else {
        this.start()
      }
    },

    start() {
      if (this.showMood) return
      let remaining = this.remaining
      if (remaining <= 0) remaining = this.duration
      // 新段起跑才敲钟；暂停后续跑不重复响
      if (remaining >= this.duration) this.playBell('start')
      this.endAt = Date.now() + remaining * 1000
      this.running = true
      this.remaining = remaining
      this.timeText = formatTime(remaining)
      this.stateText = this.stageLabel('专注中')
      this.btnText = '暂停'
      this.keepScreenOn()
      this.startTimer()
      this.draw(remaining / this.duration)
    },

    pause() {
      if (!this.running) return
      const left = Math.max(0, Math.ceil((this.endAt - Date.now()) / 1000))
      this.stopTimer()
      this.running = false
      this.remaining = left
      this.timeText = formatTime(left)
      this.stateText = this.stageLabel('已暂停')
      this.btnText = '继续'
      this.releaseKeepScreenOn()
      this.draw(left / this.duration)
      this.currentProgress = Math.round((1 - left / this.duration) * 100)
    },

    /* ---------- 单段完成 ---------- */
    onBlockDone() {
      this.stopTimer()
      this.endAt = 0
      this.running = false
      this.remaining = 0
      this.timeText = '00:00'
      this.currentProgress = 100
      this.stateText = '本段完成'
      this.btnText = '开始'
      this.draw(0)
      uni.vibrateLong({})
      this.playBell('end')
      this.releaseKeepScreenOn()
      this.moodStage = this.segments.length + 1
      this.moodStageMin = this.plan[this.segments.length] || this.durationMin
      this.showMood = true
    },

    chooseMood(key) {
      const idx = this.segments.length
      const blockMin = this.plan[idx] || this.durationMin
      this.segments = this.segments.concat([
        { min: blockMin, mood: key, at: Date.now() },
      ])
      this.showMood = false
      this.currentProgress = 0
      this.buildSegs()

      if (this.segments.length >= this.blockCount) {
        this.cycleComplete()
        return
      }

      this.enterBlock(true)
    },

    cycleComplete() {
      const stat = { happy: 0, calm: 0, anxious: 0 }
      this.segments.forEach((item) => {
        stat[item.mood] = (stat[item.mood] || 0) + 1
      })
      uni.vibrateLong({})
      uni.showModal({
        title: '完整周期完成',
        content:
          '共 ' + this.blockCount + ' 段、' + this.cycleMin + ' 分钟\n高兴 ' +
          stat.happy + ' · 平静 ' + stat.calm + ' · 焦躁 ' + stat.anxious,
        showCancel: false,
        confirmText: '再练一轮',
        confirmColor: '#B67853',
        success: () => {
          this.doReset()
        },
      })
    },

    /* ---------- 操作 ---------- */
    onReset() {
      if (this.segments.length === 0) {
        this.doReset()
        return
      }
      uni.showModal({
        title: '重开本轮？',
        content: '已完成的 ' + this.segments.length + ' 段心情记录会被清空',
        confirmText: '重开',
        confirmColor: '#B67853',
        success: (res) => {
          if (res.confirm) this.doReset()
        },
      })
    },

    doReset() {
      this.stopTimer()
      this.endAt = 0
      this.segments = []
      this.showMood = false
      this.moodStage = 1
      this.currentProgress = 0
      this.running = false
      this.buildPlan()
      this.buildSegs()
      this.enterBlock(false)
    },

    onPickPreset(min) {
      if (this.running || this.showMood) {
        uni.showToast({ title: '请先暂停计时', icon: 'none' })
        return
      }
      if (this.segments.length > 0) {
        uni.showToast({ title: '本轮进行中，请先重开', icon: 'none' })
        return
      }
      min = Number(min)
      if (!min) return
      const ok = this.presets.some((p) => p.min === min)
      if (!ok) return
      this.durationMin = min
      this.buildPlan()
      this.buildSegs()
      this.enterBlock(false)
    },

    onPickCycle(min) {
      if (this.running || this.showMood) {
        uni.showToast({ title: '请先暂停计时', icon: 'none' })
        return
      }
      if (this.segments.length > 0) {
        uni.showToast({ title: '本轮进行中，请先重开', icon: 'none' })
        return
      }
      min = Number(min)
      if (!min || min === this.cycleMin) return
      this.cycleMin = min
      // 每段选项随大周期切换；原时长若不在新选项中则换成该周期默认值
      const list = presetsFor(min)
      const kept = list.find((p) => p.min === this.durationMin)
      this.presets = list
      this.durationMin = kept ? this.durationMin : DEFAULT_MIN_BY_CYCLE[min]
      this.buildPlan()
      this.buildSegs()
      this.enterBlock(false)
    },

onTapDial() {
      this.onToggle()
    },

    goAudio() {
      uni.navigateTo({ url: '/pages/audio/audio' })
    },
  },
}
</script>

<style>
/* ===== 整体：宣纸 → 陶土 的纵向渐变（配色源自图标：陶土 #B67853 / 米白 #F9F1E4 / 深陶 #AC6B46） ===== */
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

/* 柔光层：米白暖光 + 陶土暖光，均压低不抢内容 */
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

/* ① 标题区：宣纸本色 */
.zone-header {
  padding: 26rpx 34rpx 22rpx;
}

.header-row {
  display: flex;
  align-items: center;
}

.header-side {
  flex: none;
  width: 96rpx;
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

.header-right {
  justify-content: flex-end;
}

.header-main {
  flex: 1;
  text-align: center;
}

/* 音频入口：圆形毛玻璃按钮 + 三根音量柱 */
.audio-entry {
  width: 76rpx;
  height: 76rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 250, 240, 0.78);
  box-shadow: 0 6rpx 16rpx rgba(182, 120, 83, 0.1), 0 0 0 2rpx rgba(255, 252, 244, 0.9) inset;
}

.audio-entry:active {
  opacity: 0.8;
}

.eq {
  display: flex;
  align-items: flex-end;
  height: 30rpx;
}

.eq-bar {
  width: 7rpx;
  margin: 0 3rpx;
  border-radius: 4rpx;
  background: linear-gradient(180deg, #c1855f, #a2603a);
}

.eq-1 {
  height: 14rpx;
}

.eq-2 {
  height: 30rpx;
}

.eq-3 {
  height: 20rpx;
}

.brand {
  font-size: 40rpx;
  font-weight: 600;
  color: #4a3527;
  letter-spacing: 12rpx;
}

.sub {
  margin-top: 14rpx;
  font-size: 22rpx;
  color: #a08a74;
  letter-spacing: 4rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sub-leaf {
  margin: 0 14rpx;
  color: #b67853;
  font-weight: 700;
}

/* ② 周期区：自上而下淡入陶土，作为卡片衬底 */
.zone-cycle {
  padding: 24rpx 44rpx 10rpx;
  background: linear-gradient(
    180deg,
    rgba(236, 218, 195, 0) 0%,
    rgba(228, 208, 178, 0.5) 100%
  );
}

.cycle-card {
  width: 100%;
  padding: 22rpx 26rpx;
  box-sizing: border-box;
  border-radius: 32rpx;
  border: 2rpx solid rgba(255, 252, 244, 0.85);
  background: rgba(255, 250, 240, 0.62);
  backdrop-filter: blur(10rpx);
  box-shadow: 0 14rpx 34rpx rgba(182, 120, 83, 0.1), 0 2rpx 0 rgba(255, 255, 255, 0.75) inset;
}

.cycle-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}

.cycle-title {
  font-size: 24rpx;
  color: #8a7563;
  letter-spacing: 2rpx;
}

.cycle-meta {
  font-size: 24rpx;
  font-weight: 600;
  color: #a2603a;
}

.bars {
  display: flex;
  align-items: stretch;
  margin-top: 18rpx;
}

.bar {
  position: relative;
  flex: 1 1 0;
  height: 52rpx;
  margin-right: 8rpx;
  border-radius: 26rpx;
  background: #efe7da;
  overflow: hidden;
  min-width: 34rpx;
}

.bar:last-child {
  margin-right: 0;
}

.bar.current {
  background: #ebe1d0;
}

.bar.bar-happy {
  background: #ecdfc9;
}

.bar.bar-calm {
  background: #e8e2d3;
}

.bar.bar-anxious {
  background: #f2e0cd;
}

.bar-fill {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  border-radius: 26rpx;
}

.bar-fill.fill-running {
  background: linear-gradient(135deg, #d3a37e, #b67853);
}

.bar-face {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cycle-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 14rpx;
}

.foot-item {
  font-size: 22rpx;
  color: #8a7563;
}

.foot-stat {
  font-size: 20rpx;
  color: #97816d;
}

/* ③ 计时区：陶土雾团，边缘向本色渐隐 */
.zone-timer {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10rpx 0;
  background: radial-gradient(
    120% 76% at 50% 46%,
    rgba(228, 202, 172, 0.55) 0%,
    rgba(236, 217, 195, 0.3) 46%,
    rgba(242, 236, 224, 0) 76%
  );
}

.dial-wrap {
  position: relative;
  width: 460rpx;
  height: 460rpx;
  max-width: 92%;
  max-height: 100%;
}

.dial-canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.dial-center {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.time {
  font-family: 'DIN Alternate', 'SF Pro Display', Menlo, monospace;
  font-size: 100rpx;
  font-weight: 300;
  line-height: 1.1;
  color: #4a3527;
  letter-spacing: 4rpx;
}

.time.is-running {
  animation: breathe 4s ease-in-out infinite;
}

@keyframes breathe {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.74;
  }
}

.state {
  margin-top: 14rpx;
  font-size: 24rpx;
  color: #8a7563;
  letter-spacing: 3rpx;
}

/* ④ 选择区：米白→陶土的横向色带，上下以渐变衔接 */
.zone-picker {
  padding: 18rpx 44rpx 10rpx;
  background: linear-gradient(
    180deg,
    rgba(236, 218, 195, 0) 0%,
    rgba(234, 214, 189, 0.5) 20%,
    rgba(233, 212, 184, 0.72) 100%
  );
}

.pick-row {
  display: flex;
  align-items: center;
  margin-top: 10rpx;
}

.pick-label {
  width: 92rpx;
  font-size: 22rpx;
  color: #7a6552;
  letter-spacing: 1rpx;
}

.pick-chips {
  flex: 1;
  display: flex;
}

.chip {
  flex: 1;
  margin-left: 10rpx;
  padding: 13rpx 0;
  text-align: center;
  border-radius: 24rpx;
  font-size: 24rpx;
  color: #7a6552;
  background: rgba(255, 250, 240, 0.72);
  box-shadow: 0 4rpx 14rpx rgba(182, 120, 83, 0.06);
}

.chip.is-active {
  color: #fdf9f2;
  font-weight: 500;
  background: linear-gradient(135deg, #c1855f, #ac6b46);
  box-shadow: 0 8rpx 20rpx rgba(172, 107, 70, 0.26);
}

.hint {
  margin: 16rpx 0 4rpx;
  font-size: 22rpx;
  color: #7d6a58;
  letter-spacing: 2rpx;
  text-align: center;
}

/* ⑤ 操作区：底部沉淀的陶土色，向按钮条加深 */
.zone-actions {
  display: flex;
  align-items: center;
  padding: 20rpx 44rpx calc(24rpx + constant(safe-area-inset-bottom));
  padding-bottom: calc(24rpx + env(safe-area-inset-bottom));
  background: linear-gradient(
    180deg,
    rgba(236, 218, 195, 0) 0%,
    rgba(226, 202, 172, 0.78) 24%,
    rgba(213, 185, 152, 0.95) 100%
  );
}

.btn {
  box-sizing: border-box;
  height: 92rpx;
  line-height: 92rpx;
  padding: 0;
  border: none;
  border-radius: 46rpx;
  font-size: 30rpx;
  letter-spacing: 2rpx;
}

.btn.ghost {
  flex: 1;
  margin-right: 22rpx;
  color: #6a5648;
  background: rgba(255, 251, 244, 0.85);
  box-shadow: 0 8rpx 20rpx rgba(182, 120, 83, 0.1);
}

.btn.primary {
  flex: 1.5;
  color: #fdf9f2;
  font-weight: 500;
  background: linear-gradient(135deg, #c1855f, #a2603a);
  box-shadow: 0 14rpx 28rpx rgba(162, 96, 58, 0.3);
}

.btn.ghost:active,
.btn.primary:active {
  opacity: 0.86;
}

/* 心情脸（em 控制尺寸）：三种情绪靠眼型/眉/嘴型 + 拉开色相区分 */
.face {
  position: relative;
  width: 1em;
  height: 1em;
  border-radius: 50%;
  box-sizing: border-box;
  box-shadow: inset 0 0 0 3rpx rgba(255, 255, 255, 0.5);
}

.face.small {
  font-size: 44rpx;
}

.face.large {
  font-size: 132rpx;
}

/* 眉毛：仅焦躁显示（倒八字） */
.face .brow {
  display: none;
  position: absolute;
  top: 14%;
  width: 20%;
  height: 7%;
  border-radius: 4rpx;
  background: currentColor;
}

.face .brow-l {
  left: 16%;
  transform: rotate(22deg);
}

.face .brow-r {
  right: 16%;
  transform: rotate(-22deg);
}

.face .eye {
  position: absolute;
  top: 32%;
  width: 11%;
  height: 11%;
  border-radius: 50%;
  background: currentColor;
}

.face .eye-l {
  left: 27%;
}

.face .eye-r {
  right: 27%;
}

.face .mouth {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  background: currentColor;
}

/* 高兴：暖金 + 圆眼 + 大笑嘴 */
.face.mood-happy {
  background: #f3e3bd;
  color: #a07214;
}

.face.mood-happy .eye {
  top: 30%;
  width: 13%;
  height: 13%;
}

.face.mood-happy .mouth {
  bottom: 14%;
  width: 46%;
  height: 26%;
  border-radius: 0 0 100% 100%;
}

/* 平静：雾蓝灰 + 眯线眼 + 浅笑弧（小尺寸下与眼线拉开差异） */
.face.mood-calm {
  background: #e3e0d6;
  color: #526069;
}

.face.mood-calm .eye {
  top: 36%;
  width: 27%;
  height: 7%;
  border-radius: 4rpx;
}

.face.mood-calm .mouth {
  bottom: 24%;
  width: 38%;
  height: 13%;
  border-radius: 0 0 100% 100%;
}

/* 焦躁：砖红 + 圆眼 + 倒八眉 + 潄嘴 */
.face.mood-anxious {
  background: #f6dfc9;
  color: #bf5527;
}

.face.mood-anxious .brow {
  display: block;
}

.face.mood-anxious .mouth {
  bottom: 30%;
  width: 42%;
  height: 20%;
  border-radius: 100% 100% 0 0;
}

/* 心情选择面板 */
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
  padding: 44rpx 40rpx 56rpx;
  box-sizing: border-box;
  border-radius: 40rpx 40rpx 0 0;
  background: #fdf8ee;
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

.sheet-title {
  text-align: center;
  font-size: 34rpx;
  font-weight: 600;
  color: #4a3527;
  letter-spacing: 2rpx;
}

.sheet-sub {
  margin-top: 12rpx;
  text-align: center;
  font-size: 24rpx;
  color: #a08a74;
}

.mood-row {
  display: flex;
  justify-content: space-around;
  margin-top: 44rpx;
}

.mood-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8rpx 12rpx;
}

.mood-item:active {
  opacity: 0.8;
}

.mood-label {
  margin-top: 20rpx;
  font-size: 26rpx;
  color: #5c4a3a;
  letter-spacing: 2rpx;
}

.sheet-hint {
  margin-top: 40rpx;
  text-align: center;
  font-size: 22rpx;
  color: #b0a08c;
}
</style>