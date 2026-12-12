<template>
  <view class="page">
    <view class="bg">
      <view class="glow glow-a"></view>
      <view class="glow glow-b"></view>
    </view>

    <!-- 抬头：只一句话，和「此刻」同一语气 -->
    <view class="head">
      <text class="head-line">坐下来，把心放回身体</text>
    </view>

    <!-- 周期：一条细线，不再占一整块 -->
    <view class="cycle">
      <view class="segs">
        <view v-for="(seg, i) in segs" :key="i" class="seg" :class="'is-' + seg.status">
          <view
            v-if="seg.status === 'current'"
            class="seg-progress"
            :style="'width:' + currentProgress + '%'"
          ></view>
        </view>
      </view>
      <view class="cycle-foot">
        <text class="cycle-text">{{ footText }}</text>
        <text v-if="segments.length" class="cycle-stat">{{ statFoot }}</text>
      </view>
    </view>

    <!-- 主圆：纸感圆盘 + 一圈陶土，整页唯一重心 -->
    <view class="stage">
      <view class="dial-wrap">
        <view class="dial-paper"></view>
        <!-- #ifdef APP-PLUS -->
        <view class="dial-ring" :style="ringStyle"></view>
        <view v-if="capsOn" class="cap-rot">
          <view class="dial-cap" :style="capStartStyle"></view>
        </view>
        <view v-if="capsOn" class="cap-rot" :style="capRotStyle">
          <view class="dial-cap" :style="capEndStyle"></view>
        </view>
        <!-- #endif -->
        <!-- #ifndef APP-PLUS -->
        <canvas type="2d" id="dial" canvas-id="dial" class="dial-canvas"></canvas>
        <!-- #endif -->
        <view class="dial-center" @click="onTapDial">
          <text class="time" :class="{ 'is-running': running }">{{ timeText }}</text>
          <text class="state">{{ stateText }}</text>
        </view>
      </view>
    </view>

    <!-- 选择：只有字，没有色块 -->
    <view class="pick">
      <view class="pick-row">
        <text class="pick-label">大周期</text>
        <view class="opts">
          <text
            v-for="c in cycles"
            :key="c"
            class="opt"
            :class="{ 'is-on': c === cycleMin }"
            @click="onPickCycle(c)"
          >{{ c }} 分钟</text>
        </view>
      </view>
      <view class="pick-row">
        <text class="pick-label">每段</text>
        <view class="opts">
          <text
            v-for="item in presets"
            :key="item.min"
            class="opt"
            :class="{ 'is-on': item.min === durationMin }"
            @click="onPickPreset(item.min)"
          >{{ item.label }}</text>
        </view>
      </view>
    </view>

    <!-- 操作：一个主胶囊 + 一行小字 -->
    <view class="actions">
      <view class="start" hover-class="start-hover" @click="onToggle">
        <text class="start-text">{{ btnText }}</text>
      </view>
      <text class="reset" @click="onReset">重开本轮</text>
    </view>

    <!-- 自评面板：进坐前一次（可跳过）+ 每段结束一次 -->
    <view v-if="rateOpen" class="mask">
      <view class="sheet rate-sheet">
        <text class="sheet-title">{{ rateTitle }}</text>
        <text class="sheet-sub">{{ rateSub }}</text>

        <view class="rate-top">
          <view class="face large" :class="'mood-' + rateBand">
            <view class="brow brow-l"></view>
            <view class="brow brow-r"></view>
            <view class="eye eye-l"></view>
            <view class="eye eye-r"></view>
            <view class="mouth"></view>
          </view>
          <view class="rate-num-wrap">
            <text class="rate-num">{{ rateValue }}</text>
            <text class="rate-max">/ 10</text>
          </view>
        </view>

        <text class="rate-desc">{{ rateDesc }}</text>

        <slider
          class="rate-slider"
          :value="rateValue"
          :min="0"
          :max="10"
          :step="1"
          activeColor="#b67853"
          backgroundColor="#ede1cf"
          block-color="#c1855f"
          :block-size="24"
          @changing="onRateSlider"
          @change="onRateSlider"
        />

        <view class="rate-anchors">
          <text>0 焦躁难安</text>
          <text>5 平常</text>
          <text>10 通透安住</text>
        </view>

        <view class="rate-actions">
          <text class="rate-skip" @click="skipRate">跳过</text>
          <view class="rate-ok" hover-class="ok-hover" @click="confirmRate">记下</view>
        </view>

        <text class="sheet-hint">{{ rateHint }}</text>
      </view>
    </view>
  </view>
</template>

<script>
import { isApp, staticSources } from '../../common/app-audio.js'
import { addPractice, patchLogMood, setLive, clearLive } from '../../common/practice-log.js'

const CYCLES = [30, 60, 90]

/* 大周期 → 可选的每段时长 / 默认每段时长 */
const PRESETS_BY_CYCLE = {
  30: [5, 10, 15],
  60: [10, 20, 30],
  90: [10, 15, 30],
}

const DEFAULT_MIN_BY_CYCLE = {
  30: 5,
  60: 10,
  90: 15,
}

const DEFAULT_CYCLE = 60

/* 0–10 安定度：分三档映射到既有三张脸，低分＝焦躁，中段＝平静，高分＝安住 */
function moodBand(score) {
  if (score === null || score === undefined || score === '') return 'none'
  const v = Number(score)
  if (!Number.isFinite(v)) return 'none'
  if (v <= 3) return 'anxious'
  if (v <= 6) return 'calm'
  return 'happy'
}

/** 分数 → 一句描述，帮用户稳定锚点 */
function moodDesc(score) {
  const v = Number(score)
  if (!Number.isFinite(v)) return ''
  if (v <= 2) return '心很乱，念头停不下来'
  if (v <= 4) return '有些散，但能觉察到'
  if (v <= 6) return '平常，起落都在'
  if (v <= 8) return '比较安定，身体松下来了'
  return '通透安住，几乎不起波澜'
}

/* 圆环配色：轨道 / 正常弧 / 收尾（末 20%）弧 */
const RING = {
  track: '#dcc7ae',
  arc: ['#d3a37e', '#b67853'],
  warn: ['#c98a5e', '#a9643d'],
}

function presetsFor(cycleMin) {
  const mins = PRESETS_BY_CYCLE[cycleMin] || [10, 20, 30]
  return mins.map((m) => ({ min: m, label: m + ' 分钟' }))
}

function planOf(cycleMin, durationMin) {
  // 把大周期切成段，最后一段不足则自动缩短
  const list = []
  let left = cycleMin
  while (left > 0 && list.length < 60) {
    const m = Math.min(durationMin, left)
    list.push(m)
    left -= m
  }
  return list
}

function pad(n) {
  return n < 10 ? '0' + n : String(n)
}

function formatTime(totalSeconds) {
  return pad(Math.floor(totalSeconds / 60)) + ':' + pad(totalSeconds % 60)
}

export default {
  data() {
    const initMin = DEFAULT_MIN_BY_CYCLE[DEFAULT_CYCLE]
    return {
      cycles: CYCLES,
      cycleMin: DEFAULT_CYCLE,
      durationMin: initMin,
      remaining: initMin * 60,
      timeText: formatTime(initMin * 60),
      running: false,
      stateText: '轻触开始',
      btnText: '开始',
      segments: [],
      ringRatio: 1,
      currentProgress: 0,
      /* 自评面板：'' 关闭 / 'pre' 进坐前 / 'post' 段后 */
      rateOpen: false,
      rateMode: '',
      rateValue: 5,
      preMood: null,
    }
  },

  /* 派生数据：由 cycleMin / durationMin / segments 推导，不再手工同步 */
  computed: {
    presets() {
      return presetsFor(this.cycleMin)
    },

    plan() {
      return planOf(this.cycleMin, this.durationMin)
    },

    blockCount() {
      return this.plan.length
    },

    segs() {
      const done = this.segments.length
      return this.plan.map((min, i) => {
        if (i < done) {
          const score = this.segments[i].mood
          return { status: 'done', mood: score, moodClass: moodBand(score), min }
        }
        if (i === done) return { status: 'current', mood: null, moodClass: 'none', min }
        return { status: 'idle', mood: null, moodClass: 'none', min }
      })
    },

    doneMinutes() {
      return this.segments.reduce((sum, item) => sum + item.min, 0)
    },

    /** 本轮自评汇总：均分、相对进坐的提升、三档段数 */
    stat() {
      const scores = this.segments
        .map((s) => s.mood)
        .filter((v) => typeof v === 'number')
      const sum = scores.reduce((a, b) => a + b, 0)
      const avg = scores.length ? sum / scores.length : null
      const delta =
        avg !== null && typeof this.preMood === 'number' ? avg - this.preMood : null
      return {
        scored: scores.length,
        avg,
        delta,
        avgText: avg === null ? '—' : avg.toFixed(1),
        deltaText:
          delta === null ? '' : (delta > 0 ? '+' : '') + delta.toFixed(1),
        high: scores.filter((v) => v >= 7).length,
        mid: scores.filter((v) => v >= 4 && v <= 6).length,
        low: scores.filter((v) => v <= 3).length,
      }
    },

    statFoot() {
      const st = this.stat
      if (!st.scored) return '未自评'
      let txt = '安定度 均 ' + st.avgText
      if (st.deltaText) txt += ' · 较进坐前 ' + st.deltaText
      return txt
    },

    /* ---------- 自评面板 ---------- */
    rateBand() {
      return moodBand(this.rateValue)
    },

    rateDesc() {
      return moodDesc(this.rateValue)
    },

    rateTitle() {
      return this.rateMode === 'pre' ? '进坐前，此刻几分？' : '这一段，安定几分？'
    },

    rateSub() {
      if (this.rateMode === 'pre') {
        return '本轮 ' + this.blockCount + ' 段 · 共 ' + this.cycleMin + ' 分钟'
      }
      const idx = Math.min(this.segments.length + 1, this.blockCount)
      const min = this.plan[this.segments.length] || this.durationMin
      return '第 ' + idx + ' / ' + this.blockCount + ' 段 · ' + min + ' 分钟已完成'
    },

    rateHint() {
      if (this.rateMode === 'pre') return '可跳过；跳过则本轮不计算前后提升'
      return '记下后轻触开始，进入下一段'
    },

    footText() {
      const last = this.plan[this.plan.length - 1]
      const base =
        '本轮 ' + this.blockCount + ' 段 · 每段 ' + this.durationMin + ' 分钟'
      return last === this.durationMin ? base : base + '（末段 ' + last + ' 分钟）'
    },

    /* App 端圆环：conic-gradient 直接由数据驱动，不依赖 canvas */
    ringColors() {
      const r = Math.max(0, Math.min(1, this.ringRatio))
      return r > 0.2 ? RING.arc : RING.warn
    },

    ringStyle() {
      const r = Math.max(0, Math.min(1, this.ringRatio))
      const deg = Math.round(r * 3600) / 10
      const cols = this.ringColors
      // conic-gradient 的 0deg 本就指向 12 点钟（与 canvas 需减 90° 不同），从 0deg 顺时针扫过
      const bg =
        'conic-gradient(from 0deg, ' + cols[0] + ' 0deg, ' + cols[1] + ' ' +
        deg + 'deg, ' + RING.track + ' ' + deg + 'deg 360deg)'
      return 'background:' + bg
    },

    /* 圆头端点只在圆弧「有起有止」时显示（整圆/空环时 canvas 版也看不到端点） */
    capsOn() {
      const r = this.ringRatio
      return r > 0.001 && r < 0.999
    },

    capStartStyle() {
      return 'background:' + this.ringColors[0]
    },

    capRotStyle() {
      const deg = Math.round(Math.max(0, Math.min(1, this.ringRatio)) * 3600) / 10
      return 'transform:rotate(' + deg + 'deg)'
    },

    capEndStyle() {
      return 'background:' + this.ringColors[1]
    },
  },

  onLoad() {
    this.endAt = 0
    this.timer = null
    this.ctx = null
    this.size = { w: 0, h: 0 }
    this.bellStart = null
    this.bellEnd = null
    this._keepOn = false
    this._segFirstStart = 0 // 本段第一次点开始的时间戳（练习记录用）
    this._segRids = [] // 本段记录 rid（段后自评回填用）
    this._preDone = false // 本轮是否已问过进坐前自评
    this.initBells()
    this.enterBlock()
  },

  onReady() {
    // #ifdef APP-PLUS
    this.draw(this.currentRatio())
    // #endif
    // #ifndef APP-PLUS
    this.initCanvas()
    // #endif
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
    this.setKeepScreen(false)
  },

  onUnload() {
    this.stopTimer()
    this.setKeepScreen(false)
    this.destroyBells()
  },

methods: {
    /* ---------- 磬声（开始=一声清越，结束=一声沉远，余音渐隐） ---------- */
    /**
     * App 端本地音频路径各家 ROM 表现不一：先试 `_www/...` 宏路径，
     * 报错再依次换 file:// 绝对路径、原始路径，全部失败才算哑掉。
     */
    initBells() {
      if (this.bellStart && this.bellEnd) return
      try {
        this.bellStart = this.createBell('/static/bell-start.mp3')
        this.bellEnd = this.createBell('/static/bell-end.mp3')
      } catch (e) {
        console.warn('[bell] init failed', e && e.message)
        this.bellStart = null
        this.bellEnd = null
      }
    },

    createBell(path) {
      const list = staticSources(path)
      const st = { i: 0, ctx: null, want: false, started: false }

      const build = () => {
        let ctx = null
        try {
          ctx = uni.createInnerAudioContext()
        } catch (e) {
          console.warn('[bell] create context failed', e && e.message)
          return null
        }
        try {
          ctx.obeyMuteSwitch = false
          ctx.autoplay = false
          ctx.volume = 1
        } catch (e) {}

        if (typeof ctx.onPlay === 'function') {
          ctx.onPlay(() => {
            st.started = true
            console.log('[bell] playing', list[st.i])
          })
        }
        if (typeof ctx.onError === 'function') {
          ctx.onError((e) => {
            const code = (e && (e.errCode || e.code)) || ''
            console.warn('[bell] error', code, (e && e.errMsg) || '', list[st.i])
            // 当前地址播不了：换下一个候选，若用户正在等这声磬，换完直接补播
            if (!st.want) return
            if (st.i >= list.length - 1) return
            st.i += 1
            st.started = false
            swap()
          })
        }
        try {
          ctx.src = list[st.i]
        } catch (e) {
          console.warn('[bell] set src failed', list[st.i], e && e.message)
        }
        return ctx
      }

      const swap = () => {
        const old = st.ctx
        st.ctx = null
        if (old) {
          try {
            old.destroy()
          } catch (e) {}
        }
        st.ctx = build()
        if (st.ctx && st.want) {
          try {
            st.ctx.play()
          } catch (e) {}
        }
      }

      // plus 还没就绪等异常：隔 300ms 再试，最多 3 次
      const tryBuild = (left) => {
        st.ctx = build()
        if (!st.ctx && left > 0) {
          setTimeout(() => {
            if (!st.ctx) tryBuild(left - 1)
          }, 300)
        }
      }
      tryBuild(3)

      return {
        play() {
          st.want = true
          if (!st.ctx) swap()
          if (!st.ctx) return
          // 播过的实例先回到开头；没播过的实例调 seek 在部分机型上会让它彻底哑掉
          if (st.started) {
            try {
              st.ctx.seek(0)
            } catch (e) {}
          }
          try {
            st.ctx.play()
          } catch (e) {
            console.warn('[bell] play failed', e && e.message)
          }
        },
        destroy() {
          st.want = false
          if (st.ctx) {
            try {
              st.ctx.destroy()
            } catch (e) {}
          }
          st.ctx = null
        },
      }
    },

    playBell(which) {
      if (!this.bellStart || !this.bellEnd) this.initBells()
      const bell = which === 'end' ? this.bellEnd : this.bellStart
      if (!bell) return
      try {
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

    /* ---------- 计时期间保持亮屏 ---------- */
    setKeepScreen(on) {
      if (this._keepOn === on) return
      this._keepOn = on
      // #ifdef MP-WEIXIN || APP-PLUS
      uni.setKeepScreenOn && uni.setKeepScreenOn({ keepScreenOn: on })
      // #endif
      // #ifdef APP-PLUS
      if (typeof plus !== 'undefined' && plus.screen && plus.screen.setKeepScreenOn) {
        plus.screen.setKeepScreenOn(on)
      }
      // #endif
    },

/* ---------- 圆环绘制（小程序 canvas 2d） ---------- */
    initCanvas() {
      if (isApp()) return
      uni.createSelectorQuery()
        .in(this)
        .select('#dial')
        .fields({ node: true, size: true })
        .exec((res) => {
          const item = res && res[0]
          if (!item || !item.node) return
          const dpr = uni.getSystemInfoSync().pixelRatio || 2
          item.node.width = item.width * dpr
          item.node.height = item.height * dpr
          this.ctx = item.node.getContext('2d')
          this.ctx.scale(dpr, dpr)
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
      const r = Math.max(0, Math.min(1, ratio))
      // App 端圆环由 CSS 直接渲染，这里只同步数值
      this.ringRatio = r
      // #ifdef APP-PLUS
      return
      // #endif
      // #ifndef APP-PLUS
      const ctx = this.ctx
      if (!ctx) return
      const { w, h } = this.size
      if (!w || !h) return
      const lineWidth = Math.max(7, Math.min(w, h) * 0.036)
      const radius = Math.min(w, h) / 2 - lineWidth / 2 - 4

      ctx.clearRect(0, 0, w, h)

      // 轨道
      ctx.beginPath()
      ctx.arc(w / 2, h / 2, radius, 0, Math.PI * 2)
      ctx.lineWidth = lineWidth
      ctx.lineCap = 'round'
      ctx.strokeStyle = RING.track
      ctx.stroke()

      if (r <= 0.001) return

      // 剩余时间弧（顶部起点顺时针），末 20% 转暖杏提示收尾
      const grad = ctx.createLinearGradient(w * 0.12, 0, w * 0.88, h)
      const colors = r > 0.2 ? RING.arc : RING.warn
      grad.addColorStop(0, colors[0])
      grad.addColorStop(1, colors[1])
      ctx.beginPath()
      ctx.arc(w / 2, h / 2, radius, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * r)
      ctx.lineWidth = lineWidth
      ctx.strokeStyle = grad
      ctx.stroke()
      // #endif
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
      this.draw(ratio)
      const left = Math.ceil(leftMs / 1000)
      if (left !== this.remaining) {
        this.remaining = left
        this.timeText = formatTime(left)
      }
      const progress = Math.round((1 - ratio) * 100)
      if (progress !== this.currentProgress) this.currentProgress = progress
    },

    stageLabel(suffix) {
      const idx = Math.min(this.segments.length + 1, this.blockCount)
      return '第 ' + idx + ' / ' + this.blockCount + ' 段 · ' + suffix
    },

    onToggle() {
      if (this.rateOpen) return
      this.running ? this.pause() : this.start()
    },

    start() {
      if (this.rateOpen) return
      const remaining = this.remaining > 0 ? this.remaining : this.duration
      // 整轮第一段开跑前先做一次进坐前自评（可跳过），用于算本轮提升
      if (!this._preDone && this.segments.length === 0 && remaining >= this.duration) {
        this.openRate('pre')
        return
      }
      // 新段起跑才敲磬；暂停续跑不重复响
      if (remaining >= this.duration) {
        this.playBell('start')
        this._segFirstStart = Date.now()
      }
      this.endAt = Date.now() + remaining * 1000
      this.running = true
      this.remaining = remaining
      this.timeText = formatTime(remaining)
      this.stateText = this.stageLabel('专注中')
      this.btnText = '暂停'
      this.setKeepScreen(true)
      this.startTimer()
      this.draw(remaining / this.duration)
      // 进行中会话：统计页据此在 24 小时圆环上实时显示本段
      const baseMs = Math.max(0, this.duration * 1000 - remaining * 1000)
      setLive({
        type: 'timer',
        start: this._segFirstStart || Date.now() - baseMs,
        base: baseMs,
        running: true,
        expectEnd: this.endAt,
      })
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
      this.setKeepScreen(false)
      this.draw(left / this.duration)
      this.currentProgress = Math.round((1 - left / this.duration) * 100)
      // 暂停后保留已走的时长，统计页仍能看到本段进度（静止不再增长）
      const baseMs = Math.max(0, this.duration * 1000 - left * 1000)
      setLive({
        type: 'timer',
        start: this._segFirstStart || Date.now() - baseMs,
        base: baseMs,
        running: false,
        expectEnd: 0,
      })
    },

    /* ---------- 段与周期 ---------- */
    /** 进入第 segments.length 段，等待用户轻触开始 */
    enterBlock() {
      const idx = this.segments.length
      if (idx >= this.blockCount) return
      this.duration = this.plan[idx] * 60
      this.remaining = this.duration
      this.timeText = formatTime(this.duration)
      this.currentProgress = 0
      this.stateText = '轻触开始'
      this.btnText = '开始'
      this.draw(1)
    },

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
      this.setKeepScreen(false)
      // 练习记录：每段走满才计入统计（暂停期不计；跨零点由记录模块自动拆分）
      const segMs = this.duration * 1000
      const segStart = this._segFirstStart || Date.now() - segMs
      this._segRids = addPractice('timer', segStart, segMs, { pre: this.preMood })
      this._segFirstStart = 0
      clearLive('timer')
      this.openRate('post')
    },

    /* ---------- 自评 ---------- */
    openRate(mode) {
      this.rateMode = mode
      // 段后默认停在同一分数：进坐前打过就沿用，减少一次拖动
      if (mode === 'post' && typeof this.preMood === 'number') {
        this.rateValue = this.preMood
      } else if (mode === 'pre' && typeof this.preMood === 'number') {
        this.rateValue = this.preMood
      }
      this.rateOpen = true
    },

    onRateSlider(e) {
      const v = Math.round(Number(e && e.detail ? e.detail.value : this.rateValue))
      if (Number.isFinite(v)) this.rateValue = Math.max(0, Math.min(10, v))
    },

    confirmRate() {
      const score = Math.max(0, Math.min(10, Math.round(Number(this.rateValue) || 0)))
      if (this.rateMode === 'pre') {
        this.preMood = score
        this._preDone = true
        this.rateOpen = false
        this.start()
        return
      }
      this.rateOpen = false
      patchLogMood(this._segRids, score)
      this._segRids = []
      this.finishSegment(score)
    },

    skipRate() {
      if (this.rateMode === 'pre') {
        this.preMood = null
        this._preDone = true
        this.rateOpen = false
        this.start()
        return
      }
      this.rateOpen = false
      this._segRids = []
      this.finishSegment(null)
    },

    /** 收下本段结果（null＝跳过自评），推进到下一段或结束整轮 */
    finishSegment(score) {
      const idx = this.segments.length
      this.segments.push({
        min: this.plan[idx] || this.durationMin,
        mood: score,
        at: Date.now(),
      })
      this.currentProgress = 0
      if (this.segments.length >= this.blockCount) {
        this.cycleComplete()
        return
      }
      this.enterBlock()
    },

    cycleComplete() {
      uni.vibrateLong({})
      const st = this.stat
      const moodLine = st.scored
        ? '\n安定度 均 ' + st.avgText + (st.deltaText ? '（较进坐前 ' + st.deltaText + '）' : '')
        : ''
      uni.showModal({
        title: '完整周期完成',
        content:
          '共 ' + this.blockCount + ' 段、' + this.cycleMin + ' 分钟' + moodLine,
        showCancel: false,
        confirmText: '再练一轮',
        confirmColor: '#b67853',
        success: () => this.doReset(),
      })
    },

    /* ---------- 操作 ---------- */
    /** 切换周期/段长前的一致性校验：未在计时且本轮未动过 */
    canReplan() {
      if (this.running || this.rateOpen) {
        uni.showToast({ title: '请先暂停计时', icon: 'none' })
        return false
      }
      if (this.segments.length > 0) {
        uni.showToast({ title: '本轮进行中，请先重开', icon: 'none' })
        return false
      }
      return true
    },

    onReset() {
      if (this.segments.length === 0) {
        this.doReset()
        return
      }
      uni.showModal({
        title: '重开本轮？',
        content: '已完成的 ' + this.segments.length + ' 段自评会被清空',
        confirmText: '重开',
        confirmColor: '#b67853',
        success: (res) => {
          if (res.confirm) this.doReset()
        },
      })
    },

    doReset() {
      this.stopTimer()
      this.endAt = 0
      this.segments = []
      this.rateOpen = false
      this.rateMode = ''
      this.preMood = null
      this._preDone = false
      this._segRids = []
      this.running = false
      this._segFirstStart = 0 // 重开=放弃未走完的段，按约定不计入统计
      clearLive('timer')
      this.enterBlock()
    },

    onPickCycle(min) {
      min = Number(min)
      if (!this.canReplan() || !min || min === this.cycleMin) return
      this.cycleMin = min
      // 每段选项随大周期联动：原时长不在新选项中则换成该周期默认值
      if (PRESETS_BY_CYCLE[min].indexOf(this.durationMin) < 0) {
        this.durationMin = DEFAULT_MIN_BY_CYCLE[min]
      }
      this.enterBlock()
    },

    onPickPreset(min) {
      min = Number(min)
      if (!this.canReplan() || !min) return
      if (!this.presets.some((p) => p.min === min)) return
      this.durationMin = min
      this.enterBlock()
    },

    onTapDial() {
      this.onToggle()
    },
  },
}
</script>

<style>
/* ===== 与「此刻」同一套纸感：宣纸 → 陶土 ===== */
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

/* 抬头 */
.head {
  position: relative;
  z-index: 1;
  padding: 34rpx 44rpx 0;
  text-align: center;
}

.head-line {
  font-size: 30rpx;
  color: #6a5344;
  letter-spacing: 3rpx;
}

/* 周期：一条细线 */
.cycle {
  position: relative;
  z-index: 1;
  padding: 44rpx 64rpx 0;
}

.segs {
  display: flex;
}

.seg {
  position: relative;
  flex: 1;
  height: 10rpx;
  margin-right: 10rpx;
  border-radius: 5rpx;
  background: #dcc7ae;
  overflow: hidden;
}

.seg:last-child {
  margin-right: 0;
}

.seg.is-done {
  background: linear-gradient(90deg, #d3a37e, #b67853);
}

.seg.is-current {
  background: #e8d5bf;
}

.seg-progress {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  border-radius: 5rpx;
  background: linear-gradient(90deg, #d3a37e, #b67853);
}

.cycle-foot {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-top: 16rpx;
}

.cycle-text,
.cycle-stat {
  font-size: 18rpx;
  color: #8a7058;
  letter-spacing: 1rpx;
}

/* 主圆 */
.stage {
  position: relative;
  z-index: 1;
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8rpx 0;
}

.dial-wrap {
  position: relative;
  width: 480rpx;
  height: 480rpx;
  max-width: 92%;
  max-height: 100%;
}

.dial-paper {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 42%, #fdf8ee 0%, #f6ecdc 60%, #ecdcc7 100%);
  box-shadow: 0 20rpx 52rpx rgba(166, 112, 74, 0.16), 0 0 0 2rpx rgba(255, 255, 255, 0.7) inset;
}

.dial-canvas {
  position: relative;
  z-index: 1;
  display: block;
  width: 100%;
  height: 100%;
}

/* App 端 CSS 圆环：conic-gradient + 径向遮罩，粗细与 canvas 一致 */
.dial-ring {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 1;
  border-radius: 50%;
  background: #efe2d2;
  -webkit-mask: radial-gradient(circle closest-side, transparent 0 93.2%, #000 93.8%);
  mask: radial-gradient(circle closest-side, transparent 0 93.2%, #000 93.8%);
}

.cap-rot {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 2;
}

.dial-cap {
  position: absolute;
  left: 50%;
  top: 0;
  width: 16rpx;
  height: 16rpx;
  margin-left: -8rpx;
  border-radius: 50%;
}

.dial-center {
  position: absolute;
  z-index: 3;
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
  font-size: 104rpx;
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
  margin-top: 10rpx;
  font-size: 21rpx;
  color: #8a7058;
  letter-spacing: 3rpx;
}

/* 选择：只有字 */
.pick {
  position: relative;
  z-index: 1;
  padding: 34rpx 64rpx 0;
}

.pick-row {
  display: flex;
  align-items: center;
  margin-top: 16rpx;
}

.pick-label {
  flex: none;
  width: 84rpx;
  font-size: 20rpx;
  color: #8a7058;
  letter-spacing: 2rpx;
}

.opts {
  flex: 1;
  display: flex;
}

.opt {
  margin-right: 8rpx;
  padding: 6rpx 14rpx;
  font-size: 22rpx;
  color: #846a52;
  letter-spacing: 1rpx;
  border-bottom: 2rpx solid transparent;
}

.opt.is-on {
  color: #8c4f2c;
  border-bottom-color: #b67853;
}

/* 操作 */
.actions {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40rpx 64rpx calc(40rpx + env(safe-area-inset-bottom));
}

.start {
  width: 420rpx;
  height: 92rpx;
  line-height: 92rpx;
  text-align: center;
  border-radius: 46rpx;
  background: linear-gradient(135deg, #c1855f, #a9643d);
  box-shadow: 0 12rpx 26rpx rgba(168, 100, 61, 0.24);
}

.start-text {
  font-size: 30rpx;
  color: #fdf8ee;
  letter-spacing: 8rpx;
  padding-left: 8rpx;
}

.start-hover {
  opacity: 0.9;
}

.reset {
  margin-top: 24rpx;
  font-size: 20rpx;
  color: #8a7058;
  letter-spacing: 2rpx;
}

/* ===== 自评面板 ===== */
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
  padding: 40rpx 40rpx 48rpx;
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
  display: block;
  text-align: center;
  font-size: 31rpx;
  color: #6a5344;
  letter-spacing: 2rpx;
}

.sheet-sub {
  display: block;
  margin-top: 12rpx;
  text-align: center;
  font-size: 21rpx;
  color: #a58d76;
}

.rate-sheet {
  padding-bottom: calc(44rpx + env(safe-area-inset-bottom));
}

.rate-top {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 36rpx;
}

.rate-num-wrap {
  display: flex;
  align-items: baseline;
  margin-left: 40rpx;
}

.rate-num {
  font-family: 'DIN Alternate', 'SF Pro Display', Menlo, monospace;
  font-size: 104rpx;
  line-height: 1;
  font-weight: 300;
  color: #8c4f2c;
}

.rate-max {
  margin-left: 10rpx;
  font-size: 28rpx;
  color: #a58d76;
}

.rate-desc {
  margin-top: 18rpx;
  text-align: center;
  font-size: 24rpx;
  color: #7c6553;
  letter-spacing: 1rpx;
  min-height: 34rpx;
}

.rate-slider {
  margin: 20rpx 8rpx 0;
}

.rate-anchors {
  display: flex;
  justify-content: space-between;
  padding: 0 12rpx;
  font-size: 18rpx;
  color: #b3a08c;
}

.rate-actions {
  display: flex;
  align-items: center;
  margin-top: 34rpx;
}

.rate-skip {
  flex: 0 0 auto;
  padding: 18rpx 36rpx 18rpx 0;
  font-size: 24rpx;
  color: #9a8672;
  letter-spacing: 2rpx;
}

.rate-skip:active {
  opacity: 0.7;
}

.rate-ok {
  flex: 1;
  height: 88rpx;
  line-height: 88rpx;
  text-align: center;
  border-radius: 44rpx;
  font-size: 29rpx;
  letter-spacing: 6rpx;
  color: #fdf8ee;
  background: linear-gradient(135deg, #c1855f, #a9643d);
  box-shadow: 0 10rpx 22rpx rgba(168, 100, 61, 0.24);
}

.ok-hover {
  opacity: 0.9;
}

.sheet-hint {
  display: block;
  margin-top: 34rpx;
  text-align: center;
  font-size: 18rpx;
  color: #b3a08c;
}

/* 心情脸：三档都用陶土系，不再跳色 */
.face {
  position: relative;
  width: 1em;
  height: 1em;
  border-radius: 50%;
  box-sizing: border-box;
  box-shadow: inset 0 0 0 3rpx rgba(255, 255, 255, 0.5);
}

.face.large {
  font-size: 132rpx;
}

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

.face.mood-happy {
  background: #f3e3cd;
  color: #a2603a;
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

.face.mood-calm {
  background: #ece5d8;
  color: #7c6553;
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
</style>