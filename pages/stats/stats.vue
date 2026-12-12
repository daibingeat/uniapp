<template>
  <view class="page">
    <view class="bg">
      <view class="glow glow-a"></view>
      <view class="glow glow-b"></view>
    </view>

    <scroll-view class="body" scroll-y show-scrollbar="false">
      <!-- 抬头：日期 + 一句 -->
      <view class="head">
        <text class="date">{{ todayLabel }}</text>
        <text class="line">回来几次，就算几次</text>
      </view>

      <!-- 今天：数字是主角 -->
      <view class="today">
        <view class="today-top">
          <text class="today-num">{{ today.count }}</text>
          <text class="today-unit">次回来</text>
        </view>
        <text v-if="today.splitText" class="today-split">{{ today.splitText }}</text>
        <text v-if="today.recall" class="today-recall">觉察到走神又回来 {{ today.recall }} 次</text>
      </view>

      <!-- 今天的时间：三行细线，不再叠柱状图 -->
      <view class="sec">
        <view class="sec-head">
          <text class="sec-title">今天的时间</text>
          <text v-if="!selectedIsToday" class="sec-hint">{{ selectedLabel }}</text>
        </view>
        <view v-if="selectedMood.text" class="day-mood">
          <text class="dm-score">{{ selectedMood.avgText }}</text>
          <text class="dm-label">{{ selectedMood.text }}</text>
        </view>

        <view class="axis">
          <view class="lane">
            <text class="lane-name">坐</text>
            <view class="lane-track">
              <view v-for="(b, i) in axisLanes.timer" :key="'t' + i" class="lane-blk" :style="b"></view>
            </view>
          </view>
          <view class="lane">
            <text class="lane-name">听</text>
            <view class="lane-track">
              <view v-for="(b, i) in axisLanes.audio" :key="'a' + i" class="lane-blk" :style="b"></view>
            </view>
          </view>
          <view class="lane">
            <text class="lane-name">回来</text>
            <view class="lane-track">
              <view v-for="(b, i) in axisLanes.micro" :key="'m' + i" class="lane-blk" :style="b"></view>
            </view>
          </view>
          <view class="axis-ticks">
            <text
              v-for="(t, i) in axisTicks"
              :key="'tk' + i"
              class="tk"
              :class="t.cls"
              :style="t.style"
            >{{ t.label }}</text>
          </view>
          <view v-if="nowPct !== null" class="now-line" :style="'left:' + nowPct + '%'"></view>
        </view>

        <view class="legend">
          <view class="lg"><view class="pt t"></view><text>坐</text></view>
          <view class="lg"><view class="pt f"></view><text>听</text></view>
          <view class="lg"><view class="pt m"></view><text>回来</text></view>
          <view class="lg"><view class="pt l"></view><text>进行中</text></view>
        </view>

        <view v-if="liveView" class="live-line">
          <view class="pulse"></view>
          <text>{{ liveView.typeLabel }}{{ liveView.statusText }} · 已 {{ liveView.durText }}</text>
        </view>

        <view v-if="sessions.length || liveView" class="sessions">
          <view v-for="(s, i) in sessions" :key="i" class="sess" @longpress="openEdit(s)">
            <text class="s-time">{{ s.range }}</text>
            <view class="s-right">
              <text class="s-type" :class="'s-' + s.type">{{ s.typeText }}</text>
              <text v-if="s.hasScore" class="s-mood" :class="'sm-' + s.band">安 {{ s.score }}</text>
              <text class="s-dur">{{ s.durText }}</text>
            </view>
          </view>
          <view v-if="liveView" class="sess">
            <text class="s-time">{{ liveView.range }}</text>
            <view class="s-right">
              <text class="s-type" :class="'s-' + liveView.type">{{ liveView.typeLabel }}</text>
              <text class="s-dur s-live-text">{{ liveView.statusText }}</text>
            </view>
          </view>
        </view>
        <text v-else class="empty">这一天还没有记录</text>
      </view>

      <!-- 月历：只留日期与圆点 -->
      <view class="sec">
        <view class="cal-head">
          <text class="sec-title">月历</text>
          <view class="cal-bar">
            <text class="cal-nav" @click="prevMonth">‹</text>
            <text class="cal-month">{{ viewTitle }}</text>
            <text class="cal-nav" @click="nextMonth">›</text>
          </view>
        </view>
        <view class="week-head">
          <text v-for="w in weekNames" :key="w" class="wh">{{ w }}</text>
        </view>
        <view class="grid">
          <view
            v-for="(c, i) in cells"
            :key="i"
            class="cell"
            :class="{
              'out-month': !c.inMonth,
              'is-today': c.isToday,
              'is-selected': c.key === selectedKey,
            }"
            @click="pickDay(c)"
          >
            <text class="cd">{{ c.day }}</text>
            <view class="dots">
              <view v-if="c.hasTimer" class="pt t"></view>
              <view v-if="c.hasAudio" class="pt f"></view>
              <view v-if="c.hasMicro" class="pt m"></view>
            </view>
          </view>
        </view>
        <text v-if="isOtherMonth" class="cal-today" @click="goToday">回到本月</text>
      </view>

      <!-- 生活里的回来 -->
      <view class="sec">
        <view class="sec-head">
          <text class="sec-title">生活里的回来</text>
          <text class="sec-hint">这一周</text>
        </view>
        <view v-if="sceneRows.length" class="scene-rows">
          <view v-for="s in sceneRows" :key="s.key" class="sr">
            <text class="sr-name">{{ s.name }}</text>
            <view class="sr-track"><view class="sr-fill" :style="s.style"></view></view>
            <text class="sr-count">{{ s.count }}</text>
          </view>
        </view>
        <text v-else class="scene-empty">这一周还没有生活里的记录</text>

        <view class="sub-head">
          <text>一天里的什么时候</text>
          <text class="sub-hint">近 30 天</text>
        </view>
        <view v-if="bandTotal" class="scene-rows">
          <view v-for="b in bandRows" :key="b.key" class="sr">
            <text class="sr-name">{{ b.name }}</text>
            <view class="sr-track"><view class="sr-fill" :style="b.style"></view></view>
            <text class="sr-count">{{ b.n }}</text>
          </view>
        </view>
        <text v-else class="scene-empty">这一个月还没有回来</text>
        <text v-if="bandTotal" class="foot-text">{{ bandHint }}</text>
      </view>

      <!-- 最近 14 天回来 -->
      <view class="sec">
        <view class="sec-head">
          <text class="sec-title">最近 14 天</text>
          <text class="sec-hint">每天回来几次</text>
        </view>
        <view class="cnt-bars">
          <view v-for="(d, i) in countDays" :key="'cd' + i" class="cnt-col">
            <view class="cnt-bar-wrap">
              <view v-if="d.h" class="cnt-bar" :style="d.style"></view>
            </view>
            <text class="cnt-day">{{ d.label }}</text>
          </view>
        </view>
        <text class="foot-text">{{ countFoot }}</text>
      </view>

      <!-- 安定度 -->
      <view class="sec">
        <view class="sec-head">
          <text class="sec-title">安定度</text>
          <text class="sec-hint">本周 · 0–10 自评</text>
        </view>

        <view v-if="weekMood.has" class="mood-main">
          <text class="mood-num">{{ weekMood.avgText }}</text>
          <text class="mood-unit">/ 10</text>
          <text class="mood-lift" :class="weekMood.liftCls">{{ weekMood.liftText }}</text>
        </view>
        <text v-else class="mood-main mood-empty">本周还没有自评</text>

        <view class="mood-sub">最近 14 天</view>
        <view class="mood-bars">
          <view v-for="(d, i) in moodDays" :key="'md' + i" class="mood-col">
            <view class="mood-bar-wrap">
              <view v-if="d.h" class="mood-bar" :style="d.style"></view>
            </view>
            <text class="mood-day">{{ d.label }}</text>
          </view>
        </view>
        <text class="foot-text">{{ weekMood.footText }}</text>
      </view>

      <!-- 一句话觉察 -->
      <view v-if="notes.length" class="sec">
        <view class="sec-head">
          <text class="sec-title">一句话觉察</text>
          <text class="sec-hint">本周</text>
        </view>
        <view v-for="n in notes" :key="n.key" class="note-item">
          <view class="note-meta">
            <text class="note-date">{{ n.date }}</text>
            <text class="note-scene">{{ n.scene }}</text>
            <text v-if="n.sense" class="note-sense">{{ n.sense }}</text>
          </view>
          <text v-if="n.text" class="note-text">{{ n.text }}</text>
        </view>
      </view>

      <!-- 页脚：同步与导出，都收成一行 -->
      <view class="foot">
        <view class="foot-row" @click="copyCode">
          <text class="foot-label">同步码</text>
          <text class="foot-code">{{ codeText }}</text>
          <text class="foot-act">复制</text>
        </view>
        <text class="foot-tip">{{ syncText }}</text>
        <view class="foot-bind" @click="bindOpen = !bindOpen">
          <text>{{ bindOpen ? '收起' : '换设备？绑定已有同步码' }}</text>
        </view>
        <view v-if="bindOpen" class="bind-row">
          <input
            class="bind-input"
            v-model="bindInput"
            :maxlength="9"
            placeholder="输入 8 位同步码"
            placeholder-class="bind-ph"
          />
          <text class="bind-ok" @click="doBind">绑定</text>
        </view>
        <text v-if="bindOpen" class="bind-hint">绑定后本机记录会并入该同步码，两台设备共用一份统计</text>
        <view class="foot-row foot-export" @click="exportData">
          <text class="foot-label">导出记录</text>
          <text class="foot-act">复制为文本</text>
        </view>
      </view>
    </scroll-view>

    <!-- 长按一条记录：改一句话 / 安定度，或删掉 -->
    <view v-if="editOpen" class="mask">
      <view class="sheet">
        <text class="sheet-kicker">{{ editKicker }}</text>
        <view class="am-row">
          <text class="am-label">安定</text>
          <slider
            class="am-slider"
            :value="editMood"
            :min="0"
            :max="10"
            :step="1"
            activeColor="#b67853"
            backgroundColor="#ede1cf"
            block-color="#c1855f"
            :block-size="22"
            @changing="onEditMood"
            @change="onEditMood"
          />
          <text class="am-num">{{ editMood }}</text>
        </view>
        <scroll-view class="edit-scenes" scroll-x>
          <view
            v-for="s in editSceneOptions"
            :key="s.key"
            class="chip"
            :class="editScene === s.key ? 'chip-on' : ''"
            @click="editScene = s.key"
          >
            <text class="chip-text">{{ s.name }}</text>
          </view>
        </scroll-view>
        <input
          class="note-input"
          v-model="editNote"
          :maxlength="40"
          placeholder="一句话：当时看见或听见了什么"
          placeholder-class="note-ph"
          :adjust-position="true"
        />
        <view class="actions">
          <text class="skip" @click="editOpen = false">取消</text>
          <text class="del" @click="delEdit">删掉</text>
          <view class="ok" hover-class="ok-hover" @click="saveEdit">存下</view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { queryRange, syncPending, syncMoods, claimHistory, syncDirty, updateLog, removeLog, dateKey, startOfDay, getLive } from '../../common/practice-log.js'
import { getSyncCode, setSyncCode, formatCode } from '../../common/identity.js'
import { sceneName, senseName, allScenes } from '../../common/scenes.js'

/* 坐=深陶红，听=深暖褐，回来=浅砂金（同一暖色系，用深浅区分）；进行中＝淡填充 + 深色内描边 */
const COLORS = {
  track: '#dccbb3',
  timer: '#8c4f2c',
  audio: '#7a6a58',
  micro: '#c9955f',
}
const LIVE_COLORS = {
  timer: '#e0c6ab',
  audio: '#cfc2b1',
}
/** 类型 → 中文：坐 / 听 / 回来 */
const TYPE_NAMES = {
  timer: '坐',
  audio: '听',
  micro: '回来',
}
const MOOD_COLORS = {
  low: '#a59a8b',
  mid: '#b07a52',
  high: '#8c4f2c',
}

/* 月历底色：灰褐 → 陶土 → 深陶，三阶拉开（越高越深） */
const MOOD_TINTS = {
  low: 'rgba(165, 154, 139, 0.16)',
  mid: 'rgba(176, 122, 82, 0.22)',
  high: 'rgba(140, 79, 44, 0.3)',
}
const DAY_MS = 86400000
const WEEK_NAMES = ['一', '二', '三', '四', '五', '六', '日']
const WEEK_CN = ['日', '一', '二', '三', '四', '五', '六']

/** 一天里的六个时段：按生活节奏切，而不是按钟点切 */
const BANDS = [
  { key: 'dawn', name: '清晨 5–8', from: 5, to: 8 },
  { key: 'morning', name: '上午 8–12', from: 8, to: 12 },
  { key: 'noon', name: '午后 12–17', from: 12, to: 17 },
  { key: 'dusk', name: '傍晚 17–19', from: 17, to: 19 },
  { key: 'night', name: '夜里 19–23', from: 19, to: 23 },
  { key: 'deep', name: '深夜 23–5', from: 23, to: 5 },
]

/** 安定度 0–10 → 色档：低＝灰褐，中＝陶土，高＝深陶 */
function moodTone(v) {
  if (v === null || v === undefined) return ''
  if (v < 4) return 'low'
  if (v < 7) return 'mid'
  return 'high'
}

function moodColor(v) {
  return MOOD_COLORS[moodTone(v)] || MOOD_COLORS.mid
}

function moodBand(score) {
  if (typeof score !== 'number') return 'none'
  if (score <= 3) return 'low'
  if (score <= 6) return 'mid'
  return 'high'
}

function pad(n) {
  return n < 10 ? '0' + n : String(n)
}

function fmtHM(ms) {
  const d = new Date(ms)
  return pad(d.getHours()) + ':' + pad(d.getMinutes())
}

/** 毫秒 → 「x 小时 y 分 / y 分钟 / 30 秒」 */
function fmtDur(ms) {
  const sec = Math.round((ms || 0) / 1000)
  if (sec <= 0) return '0 分钟'
  if (sec < 60) return sec + ' 秒'
  const min = Math.round(sec / 60)
  if (min < 60) return min + ' 分钟'
  const h = Math.floor(min / 60)
  const m = min % 60
  return m ? h + ' 小时 ' + m + ' 分' : h + ' 小时'
}

/** 月.日 */
function fmtMD(ms) {
  const d = new Date(ms)
  return d.getMonth() + 1 + '.' + pad(d.getDate())
}

export default {
  data() {
    const now = new Date()
    return {
      weekNames: WEEK_NAMES,
      viewY: now.getFullYear(),
      viewM: now.getMonth(),
      selectedKey: dateKey(Date.now()),
      logs: [],
      live: null,
      source: 'local',
      loadedFrom: 0,
      codeText: '',
      bindOpen: false,
      bindInput: '',
      // 长按编辑
      editOpen: false,
      editItem: null,
      editNote: '',
      editMood: 5,
      editScene: '',
    }
  },

  watch: {},

  created() {
    this._liveTimer = null
    this.codeText = formatCode(getSyncCode())
  },

  computed: {
    /* ---------- 汇总：dateKey → 当日记录（含自评加权） ---------- */
    dayMap() {
      const map = {}
      this.logs.forEach((l) => {
        const k = dateKey(l.start)
        if (!map[k]) map[k] = { timer: 0, audio: 0, micro: 0, items: [], mSum: 0, mW: 0, preSum: 0, preW: 0 }
        if (l.type === 'micro') map[k].micro += 1
        else map[k][l.type] += l.dur
        map[k].items.push(l)
        // 时长加权：短碎片不会把当日均分拉偏；快记没有时长，仍算一份完整的状态
        const w = l.type === 'micro' ? Math.max(l.dur || 0, 60000) : l.dur || 0
        if (typeof l.mood === 'number') {
          map[k].mSum += l.mood * w
          map[k].mW += w
        }
        if (typeof l.pre === 'number') {
          map[k].preSum += l.pre * w
          map[k].preW += w
        }
      })
      return map
    },

    /* ---------- 月历 ---------- */
    cells() {
      const dm = this.dayMap
      const first = new Date(this.viewY, this.viewM, 1)
      const offset = (first.getDay() + 6) % 7 // 周一开头
      const start = new Date(this.viewY, this.viewM, 1 - offset).getTime()
      const todayKey = dateKey(Date.now())
      const liveKey = this.live ? dateKey(this.live.start) : ''
      const liveType = this.live ? this.live.type : ''
      const list = []
      for (let i = 0; i < 42; i++) {
        const ms = start + i * DAY_MS
        const key = dateKey(ms)
        const day = dm[key] || { timer: 0, audio: 0, micro: 0, items: [], mSum: 0, mW: 0 }
        const inMonth = new Date(ms).getMonth() === this.viewM
        const moodAvg = day.mW ? day.mSum / day.mW : null
        // 当日自评底色：选中日有自己的高亮，不再叠色
        const tint =
          inMonth && moodAvg !== null && key !== this.selectedKey
            ? 'background:' + (MOOD_TINTS[moodTone(moodAvg)] || '')
            : ''
        list.push({
          key,
          day: new Date(ms).getDate(),
          inMonth,
          isToday: key === todayKey,
          hasTimer: day.timer > 0 || (key === liveKey && liveType === 'timer'),
          hasAudio: day.audio > 0 || (key === liveKey && liveType === 'audio'),
          hasMicro: day.micro > 0,
          moodAvg,
          tint,
        })
      }
      return list
    },

    viewTitle() {
      return this.viewY + ' 年 ' + (this.viewM + 1) + ' 月'
    },

    /* ---------- 选中日：24 小时圆环 ---------- */
    selectedDay() {
      return (
        this.dayMap[this.selectedKey] || {
          timer: 0,
          audio: 0,
          micro: 0,
          items: [],
          mSum: 0,
          mW: 0,
          preSum: 0,
          preW: 0,
        }
      )
    },

    /** 当日安定度均分 / 相对进坐的提升 */
    selectedMood() {
      const d = this.selectedDay
      if (!d.mW) return { text: '', avgText: '', lift: null }
      const avg = d.mSum / d.mW
      const lift = d.preW ? avg - d.preSum / d.preW : null
      return {
        avgText: avg.toFixed(1),
        text:
          lift === null
            ? '安定度'
            : '安定度 · 较进坐前 ' + (lift > 0 ? '+' : '') + lift.toFixed(1),
        lift,
      }
    },

    selectedDayStart() {
      const d = new Date(this.selectedKey.replace(/-/g, '/') + ' 12:00:00')
      d.setHours(0, 0, 0, 0)
      return d.getTime()
    },

    /** 进行中的会话若与选中日有交集，裁到当日范围内 */
    liveOnDay() {
      const live = this.live
      if (!live) return null
      const ds = this.selectedDayStart
      const de = ds + DAY_MS
      const a = live.start
      const b = live.start + live.dur
      if (b <= ds || a >= de) return null
      return { type: live.type, from: Math.max(a, ds), to: Math.min(b, de) }
    },

    liveView() {
      const lv = this.liveOnDay
      if (!lv) return null
      const paused = !!(this.live && this.live.paused)
      return {
        type: lv.type,
        typeLabel: TYPE_NAMES[lv.type] || '回来',
        statusText: paused ? '暂停中' : '进行中',
        range: fmtHM(lv.from) + ' – 现在',
        durText: fmtDur(lv.to - lv.from),
      }
    },

    selectedLabel() {
      const d = new Date(this.selectedKey.replace(/-/g, '/') + ' 12:00:00')
      return (d.getMonth() + 1) + ' 月 ' + d.getDate() + ' 日 · 周' + WEEK_CN[d.getDay()]
    },

    dayTotalText() {
      const d = this.selectedDay
      const ms = d.timer + d.audio + (d.items || []).reduce((s, l) => (l.type === 'micro' ? s + l.dur : s), 0)
      return fmtDur(ms)
    },

    daySplitText() {
      const d = this.selectedDay
      const parts = []
      if (d.timer) parts.push('坐 ' + fmtDur(d.timer))
      if (d.audio) parts.push('听 ' + fmtDur(d.audio))
      if (d.micro) parts.push('回来 ' + d.micro + ' 次')
      return parts.length ? parts.join(' · ') : '这一天还没有安住'
    },

    /* ---------- 一天视图：双泳道时间轴 ---------- */
    /**
     * 每类练习的时段块：左侧按真实起始时刻定位、宽度按时长；
     * 同一类相邻记录（间隔 < 1 分钟）合并为一块，避免接缝。
     * 样式输出字符串（小程序端内联 style 对象不可靠）。
     */
    axisLanes() {
      const ds = this.selectedDayStart
      const de = ds + DAY_MS
      const build = (type, merge) => {
        const segs = []
        ;(this.selectedDay.items || []).forEach((l) => {
          if (l.type !== type) return
          const a = Math.max(l.start, ds)
          const b = Math.min(l.start + l.dur, de)
          if (b <= a) return
          segs.push({ off: a - ds, dur: b - a })
        })
        segs.sort((x, y) => x.off - y.off)
        const merged = []
        segs.forEach((s) => {
          const last = merged[merged.length - 1]
          // 回来的时长只有几十秒，合并会把整天糊成一条，所以 micro 不合并
          if (merge && last && s.off <= last.off + last.dur + 60000) {
            last.dur = Math.max(last.dur, s.off + s.dur - last.off)
          } else {
            merged.push({ off: s.off, dur: s.dur })
          }
        })
        const blocks = merged.map((s) => this.blockStyle(s.off, s.dur, COLORS[type]))
        const lv = this.liveOnDay
        if (lv && lv.type === type) {
          // 进行中：淡填充 + 同色内描边，既轻又能看出边界
          blocks.push(
            this.blockStyle(lv.from - ds, lv.to - lv.from, LIVE_COLORS[type], COLORS[type])
          )
        }
        return blocks
      }
      return {
        timer: build('timer', true),
        audio: build('audio', true),
        micro: build('micro', false),
      }
    },

    axisTicks() {
      return [
        { label: '0时', style: 'left:0%', cls: 'first' },
        { label: '6时', style: 'left:25%', cls: '' },
        { label: '12时', style: 'left:50%', cls: '' },
        { label: '18时', style: 'left:75%', cls: '' },
        { label: '24时', style: 'left:100%', cls: 'last' },
      ]
    },

    /** 今日的「现在」竖线（跟随 10 秒刷新变化） */
    nowPct() {
      if (!this.live) return null
      const ds = this.selectedDayStart
      if (dateKey(this.live.start) !== this.selectedKey) return null
      const pct = ((Date.now() - ds) / DAY_MS) * 100
      return Math.max(0, Math.min(100, pct)).toFixed(2)
    },

    /* ---------- 一天视图：每小时柱状图 ---------- */
    hourBars() {
      const ds = this.selectedDayStart
      const de = ds + DAY_MS
      const hours = []
      for (let h = 0; h < 24; h++) hours.push({ t: 0, f: 0, l: 0 })

      ;(this.selectedDay.items || []).forEach((l) => {
        const a = Math.max(l.start, ds)
        const b = Math.min(l.start + l.dur, de)
        if (b <= a) return
        for (let h = 0; h < 24; h++) {
          const ha = ds + h * 3600000
          const ov = Math.min(b, ha + 3600000) - Math.max(a, ha)
          if (ov > 0) {
            if (l.type === 'timer') hours[h].t += ov
            else hours[h].f += ov
          }
        }
      })

      const lv = this.liveOnDay
      if (lv) {
        for (let h = 0; h < 24; h++) {
          const ha = ds + h * 3600000
          const ov = Math.min(lv.to, ha + 3600000) - Math.max(lv.from, ha)
          if (ov > 0) hours[h].l += ov
        }
      }

      // 至少按 60 分钟标尺，太矮的柱子给 1.5% 保底可见
      const max = Math.max(3600000, ...hours.map((h) => h.t + h.f + h.l))
      const pct = (ms) => (ms > 0 ? Math.max(1.5, (ms / max) * 100) : 0)
      return hours.map((h) => ({
        t: h.t ? 'height:' + pct(h.t).toFixed(2) + '%' : '',
        f: h.f ? 'height:' + pct(h.f).toFixed(2) + '%' : '',
        l: h.l ? 'height:' + pct(h.l).toFixed(2) + '%' : '',
      }))
    },

    /* ---------- 选中日：时段明细 ---------- */
    sessions() {
      return (this.selectedDay.items || [])
        .slice()
        .sort((a, b) => a.start - b.start)
        .map((l) => ({
          rid: l.rid,
          type: l.type,
          typeText: TYPE_NAMES[l.type] || '回来',
          range: l.dur > 0 ? fmtHM(l.start) + ' – ' + fmtHM(l.start + l.dur) : fmtHM(l.start),
          durText: l.dur > 0 ? fmtDur(l.dur) : '记一下',
          sceneKey: l.scene || '',
          sceneText: sceneName(l.scene),
          note: l.note || '',
          hasScore: typeof l.mood === 'number',
          score: typeof l.mood === 'number' ? l.mood : null,
          band: moodBand(l.mood),
        }))
    },

    /* ---------- 本周安定度 ---------- */
    weekMood() {
      const monday = this.mondayNow()
      let sum = 0
      let w = 0
      let liftSum = 0
      let liftW = 0
      let high = null
      let low = null
      let count = 0
      this.logs.forEach((l) => {
        if (l.start < monday) return
        if (typeof l.mood === 'number') {
          count += 1
          sum += l.mood * l.dur
          w += l.dur
          high = high === null ? l.mood : Math.max(high, l.mood)
          low = low === null ? l.mood : Math.min(low, l.mood)
          if (typeof l.pre === 'number') {
            liftSum += (l.mood - l.pre) * l.dur
            liftW += l.dur
          }
        }
      })
      const avg = w ? sum / w : null
      const lift = liftW ? liftSum / liftW : null
      return {
        has: avg !== null,
        avgText: avg === null ? '—' : avg.toFixed(1),
        liftText:
          lift === null
            ? '暂无前后对比'
            : (lift > 0 ? '+' : '') + lift.toFixed(1) + ' 较进坐前',
        liftCls: lift === null ? 'flat' : lift > 0 ? 'up' : lift < 0 ? 'down' : 'flat',
        footText:
          avg === null
            ? '练完一段后给它打个分，这里会长出你的曲线'
            : '已自评 ' + count + ' 段 · 最高 ' + high + ' · 最低 ' + low,
      }
    },

    /** 最近 14 天安定度柱：高度按 0–10，颜色按色档 */
    moodDays() {
      const dm = this.dayMap
      const today = startOfDay(Date.now())
      const list = []
      for (let i = 13; i >= 0; i--) {
        const ms = today - i * DAY_MS
        const key = dateKey(ms)
        const day = dm[key]
        const avg = day && day.mW ? day.mSum / day.mW : null
        list.push({
          label: String(new Date(ms).getDate()),
          h: avg !== null,
          style:
            avg === null
              ? ''
              : 'height:' +
                Math.max(6, (avg / 10) * 100).toFixed(1) +
                '%;background:#b07a52',
        })
      }
      return list
    },

    /* ---------- 今天 ---------- */
    isOtherMonth() {
      const now = new Date()
      return this.viewY !== now.getFullYear() || this.viewM !== now.getMonth()
    },

    selectedIsToday() {
      return this.selectedKey === dateKey(Date.now())
    },

    todayLabel() {
      const d = new Date()
      return (d.getMonth() + 1) + ' 月 ' + d.getDate() + ' 日 · 周' + WEEK_CN[d.getDay()]
    },

    today() {
      const key = dateKey(Date.now())
      const items = this.logs.filter((l) => dateKey(l.start) === key)
      let t = 0
      let f = 0
      let micro = 0
      let recall = 0
      items.forEach((l) => {
        if (l.type === 'timer') t += l.dur
        else if (l.type === 'audio') f += l.dur
        else {
          micro += 1
          recall += l.recall || 0
        }
      })
      const parts = []
      if (t) parts.push('坐 ' + fmtDur(t))
      if (f) parts.push('听 ' + fmtDur(f))
      return {
        count: micro,
        recall,
        splitText: parts.length ? parts.join(' · ') : '还没有记录，随时可以回来',
      }
    },

    /* ---------- 本周生活场景 ---------- */
    sceneRows() {
      const monday = this.mondayNow()
      const map = {}
      this.logs.forEach((l) => {
        if (l.type !== 'micro' || !l.scene || l.start < monday) return
        map[l.scene] = (map[l.scene] || 0) + 1
      })
      const rows = Object.keys(map)
        .map((key) => ({ key, name: sceneName(key), count: map[key] }))
        .sort((a, b) => b.count - a.count)
      const max = rows.length ? rows[0].count : 0
      return rows.map((r) =>
        Object.assign({}, r, {
          style: 'width:' + (max ? Math.max(10, Math.round((r.count / max) * 100)) : 0) + '%',
        })
      )
    },

    /* ---------- 最近 14 天回来次数 ---------- */
    countDays() {
      const today = startOfDay(Date.now())
      const from = today - 13 * DAY_MS
      const byDay = {}
      this.logs.forEach((l) => {
        if (l.type !== 'micro' || l.start < from) return
        const k = dateKey(l.start)
        byDay[k] = (byDay[k] || 0) + 1
      })
      const max = Math.max(1, ...Object.keys(byDay).map((k) => byDay[k]))
      const list = []
      for (let i = 13; i >= 0; i--) {
        const ms = today - i * DAY_MS
        const count = byDay[dateKey(ms)] || 0
        list.push({
          label: String(new Date(ms).getDate()),
          count,
          h: true,
          style:
            'height:' +
            (count ? Math.max(10, Math.round((count / max) * 100)) : 4) +
            '%;background:' +
            (count ? (i === 0 ? '#b07a52' : '#dcc0a1') : '#eadcc8'),
        })
      }
      return list
    },

    countFoot() {
      const from = startOfDay(Date.now()) - 13 * DAY_MS
      const list = this.logs.filter((l) => l.type === 'micro' && l.start >= from)
      if (!list.length) return '这 14 天还没有回来'
      return '共 ' + list.length + ' 次 · 平均每天 ' + (list.length / 14).toFixed(1) + ' 次'
    },

    /* ---------- 一天里的什么时候（近 30 天，只看生活里的回来） ---------- */
    bandRows() {
      const from = startOfDay(Date.now()) - 29 * DAY_MS
      const bands = BANDS.map((b) => Object.assign({}, b, { n: 0 }))
      this.logs.forEach((l) => {
        if (l.type !== 'micro' || l.start < from) return
        const h = new Date(l.start).getHours()
        const b = bands.find((x) =>
          x.from < x.to ? h >= x.from && h < x.to : h >= x.from || h < x.to
        )
        if (b) b.n += 1
      })
      const max = Math.max(1, ...bands.map((b) => b.n))
      return bands.map((b) => ({
        key: b.key,
        name: b.name,
        n: b.n,
        style: 'width:' + (b.n ? Math.max(8, Math.round((b.n / max) * 100)) : 0) + '%',
      }))
    },

    bandTotal() {
      return this.bandRows.reduce((s, b) => s + b.n, 0)
    },

    bandHint() {
      const rows = this.bandRows.filter((b) => b.n > 0)
      if (!rows.length) return ''
      const top = rows.slice().sort((a, b) => b.n - a.n)[0]
      return '回来最多的是' + top.name + ' · 近一个月共 ' + this.bandTotal + ' 次'
    },

    /* ---------- 长按修改 ---------- */
    editKicker() {
      const it = this.editItem
      return it ? it.range + ' · ' + it.typeText : ''
    },

    editSceneOptions() {
      return allScenes()
    },

    /* ---------- 本周一句话觉察 ---------- */
    notes() {
      const monday = this.mondayNow()
      return this.logs
        .filter((l) => l.type === 'micro' && l.start >= monday && (l.note || l.sense))
        .sort((a, b) => b.start - a.start)
        .slice(0, 8)
        .map((l) => ({
          key: l.rid,
          date: fmtMD(l.start),
          scene: sceneName(l.scene),
          sense: senseName(l.sense),
          text: l.note || '',
        }))
    },

    syncText() {
      return this.source === 'cloud'
        ? '数据已与云端同步'
        : '当前展示本地记录 · 联网后自动同步云端'
    },
  },

  onShow() {
    // 先出本地数据，云端返回后再刷新
    this.codeText = formatCode(getSyncCode())
    this.load()
    syncPending()
    syncMoods()
    syncDirty()
    claimHistory()
    // 进行中会话：每 10 秒刷新，圆环上的浅色弧随之实时生长
    this.refreshLive()
    this.stopLiveTick()
    this._liveTimer = setInterval(() => this.refreshLive(), 10000)
  },

  onHide() {
    this.stopLiveTick()
  },

  onUnload() {
    this.stopLiveTick()
  },

  methods: {
    /* ---------- 长按一条记录 ---------- */
    openEdit(s) {
      if (!s || !s.rid) return
      this.editItem = s
      this.editNote = s.note || ''
      this.editMood = typeof s.score === 'number' ? s.score : 5
      this.editScene = s.sceneKey || ''
      this.editOpen = true
    },

    onEditMood(e) {
      const v = e && e.detail ? Number(e.detail.value) : NaN
      if (Number.isFinite(v)) this.editMood = Math.max(0, Math.min(10, Math.round(v)))
    },

    saveEdit() {
      const rid = this.editItem && this.editItem.rid
      if (!rid) return
      updateLog(rid, { note: this.editNote, mood: this.editMood, scene: this.editScene })
      this.editOpen = false
      this.load()
      uni.showToast({ title: '改好了', icon: 'none' })
    },

    delEdit() {
      const rid = this.editItem && this.editItem.rid
      if (!rid) return
      uni.showModal({
        title: '删掉这条记录？',
        content: '删掉之后就找不回来了',
        confirmText: '删掉',
        cancelText: '留着',
        success: (r) => {
          if (!r.confirm) return
          removeLog(rid)
          this.editOpen = false
          this.load()
          uni.showToast({ title: '已删掉', icon: 'none' })
        },
      })
    },

    /* ---------- 导出：让数据能被带走 ---------- */
    exportData() {
      const since = startOfDay(Date.now()) - 364 * DAY_MS
      const list = this.logs.filter((l) => l.start >= since && l.deleted !== 1)
      if (!list.length) {
        uni.showToast({ title: '还没有可导出的记录', icon: 'none' })
        return
      }
      const rows = list.map((l) => ({
        time: new Date(l.start).toISOString(),
        type: l.type,
        seconds: Math.round((l.dur || 0) / 1000),
        mood: typeof l.mood === 'number' ? l.mood : null,
        pre: typeof l.pre === 'number' ? l.pre : null,
        scene: l.scene || '',
        recall: l.recall || 0,
        sense: l.sense || '',
        note: l.note || '',
      }))
      const text = JSON.stringify(
        { app: '正念时钟', syncCode: getSyncCode(), count: rows.length, logs: rows },
        null,
        1
      )
      if (text.length > 900000) {
        uni.showToast({ title: '记录太多，先按月导出', icon: 'none' })
        return
      }
      uni.setClipboardData({
        data: text,
        success: () => uni.showToast({ title: '已复制 ' + rows.length + ' 条', icon: 'none' }),
        fail: () => uni.showToast({ title: '复制失败', icon: 'none' }),
      })
    },

    /* ---------- 数据加载 ---------- */
    /** 覆盖范围：本月 + 上月 + 去年同月（同比）+ 去年同周，前后各留余量 */
    load() {
      if (!this.loadedFrom) {
        const now = new Date()
        this.loadedFrom =
          new Date(now.getFullYear(), now.getMonth() - 12, 1).getTime() - 3 * DAY_MS
      }
      queryRange(this.loadedFrom, Date.now() + DAY_MS, (list, source) => {
        this.logs = list
        this.source = source
      })
    },

    /** 月历翻到未加载过的更早月份时，向前扩一段查询范围 */
    ensureMonthLoaded() {
      const monthStart = new Date(this.viewY, this.viewM, 1).getTime()
      if (monthStart < this.loadedFrom) {
        this.loadedFrom = monthStart - 12 * 31 * DAY_MS
        this.load()
      }
    },

    /* ---------- 月历操作 ---------- */
    prevMonth() {
      this.viewM -= 1
      if (this.viewM < 0) {
        this.viewM = 11
        this.viewY -= 1
      }
      this.ensureMonthLoaded()
    },

    nextMonth() {
      this.viewM += 1
      if (this.viewM > 11) {
        this.viewM = 0
        this.viewY += 1
      }
    },

    goToday() {
      const now = new Date()
      this.viewY = now.getFullYear()
      this.viewM = now.getMonth()
      this.selectedKey = dateKey(Date.now())
    },

    pickDay(c) {
      if (!c.inMonth) return
      this.selectedKey = c.key
    },

    /* ---------- 工具 ---------- */
    /** 时间轴色块样式串（最小宽度由 CSS min-width 8rpx 保底）；live 传描边色 */
    blockStyle(off, dur, color, outline) {
      const l = Math.max(0, Math.min(100, (off / DAY_MS) * 100))
      const w = Math.max(0, Math.min(100 - l, (dur / DAY_MS) * 100))
      let s = 'left:' + l.toFixed(3) + '%;width:' + w.toFixed(3) + '%;background:' + color
      if (outline) s += ';box-shadow:inset 0 0 0 1px ' + outline
      return s
    },

    refreshLive() {
      this.live = getLive()
    },

    stopLiveTick() {
      if (this._liveTimer) {
        clearInterval(this._liveTimer)
        this._liveTimer = null
      }
    },

    mondayNow() {
      const d = new Date()
      d.setHours(0, 0, 0, 0)
      return d.getTime() - ((d.getDay() + 6) % 7) * DAY_MS
    },

    /* ---------- 同步码 ---------- */
    copyCode() {
      uni.setClipboardData({
        data: this.codeText,
        success: () => uni.showToast({ title: '同步码已复制', icon: 'none' }),
      })
    },

    doBind() {
      const code = setSyncCode(this.bindInput)
      if (!code) {
        uni.showToast({ title: '同步码应为 8 位字母或数字', icon: 'none' })
        return
      }
      this.codeText = formatCode(code)
      this.bindOpen = false
      this.bindInput = ''
      // 本机记录并入新码，随后按新码重新拉取
      claimHistory(true)
      this.load()
      uni.showToast({ title: '已绑定 ' + formatCode(code), icon: 'none' })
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

.body {
  position: relative;
  z-index: 1;
  flex: 1 1 auto;
  min-height: 0;
  box-sizing: border-box;
  padding: 24rpx 40rpx calc(40rpx + env(safe-area-inset-bottom));
}

/* 抬头 */
.head {
  text-align: center;
}

.date {
  display: block;
  font-size: 21rpx;
  color: #a08a74;
  letter-spacing: 3rpx;
}

.line {
  display: block;
  margin-top: 22rpx;
  font-size: 31rpx;
  color: #6a5344;
  letter-spacing: 2rpx;
}

/* 今天 */
.today {
  margin-top: 42rpx;
  text-align: center;
}

.today-top {
  display: flex;
  align-items: baseline;
  justify-content: center;
}

.today-num {
  font-family: 'DIN Alternate', 'SF Pro Display', Menlo, monospace;
  font-size: 92rpx;
  line-height: 1;
  font-weight: 300;
  color: #8c4f2c;
}

.today-unit {
  margin-left: 14rpx;
  font-size: 21rpx;
  color: #a58d76;
  letter-spacing: 2rpx;
}

.today-split {
  display: block;
  margin-top: 14rpx;
  font-size: 19rpx;
  color: #a58d76;
  letter-spacing: 1rpx;
}

.today-recall {
  display: block;
  margin-top: 8rpx;
  font-size: 18rpx;
  color: #a2603a;
}

/* 分区：只有间距与一条细线 */
.sec {
  margin-top: 52rpx;
}

.sec-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}

.sec-title {
  font-size: 24rpx;
  color: #6a5344;
  letter-spacing: 2rpx;
}

.sec-hint {
  font-size: 18rpx;
  color: #a58d76;
}

/* 一天 */
.day-sum {
  margin-top: 26rpx;
}

.day-total {
  font-family: 'DIN Alternate', 'SF Pro Display', Menlo, monospace;
  font-size: 44rpx;
  color: #4a3527;
  letter-spacing: 1rpx;
}

.day-split {
  display: block;
  margin-top: 8rpx;
  font-size: 19rpx;
  color: #a08a74;
}

.day-mood {
  margin-top: 10rpx;
}

.dm-score {
  font-family: 'DIN Alternate', Menlo, monospace;
  font-size: 26rpx;
  color: #8c4f2c;
  margin-right: 8rpx;
}

.dm-label {
  font-size: 18rpx;
  color: #a58d76;
  letter-spacing: 1rpx;
}

/* 时间轴 */
.axis {
  position: relative;
  margin-top: 30rpx;
}

.lane {
  margin-top: 16rpx;
}

.lane-name {
  display: block;
  font-size: 17rpx;
  color: #8a7058;
  letter-spacing: 1rpx;
  margin-bottom: 7rpx;
}

.lane-track {
  position: relative;
  height: 16rpx;
  border-radius: 8rpx;
  background: #dccbb3;
  overflow: hidden;
}

.lane-blk {
  position: absolute;
  top: 2rpx;
  height: 12rpx;
  border-radius: 6rpx;
  min-width: 6rpx;
}

.axis-ticks {
  position: relative;
  height: 26rpx;
  margin-top: 10rpx;
}

.tk {
  position: absolute;
  font-size: 16rpx;
  color: #9a7f68;
  transform: translateX(-50%);
}

.tk.first {
  transform: none;
}

.tk.last {
  transform: translateX(-100%);
}

/* 「现在」竖线：全页唯一的一点深色 */
.now-line {
  position: absolute;
  top: 0;
  bottom: 30rpx;
  width: 2rpx;
  background: rgba(140, 79, 44, 0.6);
}

/* 图例 */
.legend {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  margin-top: 6rpx;
}

.lg {
  display: flex;
  align-items: center;
  margin: 4rpx 16rpx 0 0;
  font-size: 17rpx;
  color: #8a6a52;
}

.pt {
  width: 9rpx;
  height: 9rpx;
  border-radius: 50%;
  margin-right: 7rpx;
}

.pt.t {
  background: #8c4f2c;
}

.pt.f {
  background: #7a6a58;
}

.pt.m {
  background: #b07a52;
}

.pt.l {
  background: #d9b596;
}

.live-line {
  display: flex;
  align-items: center;
  margin-top: 14rpx;
  font-size: 18rpx;
  color: #8c6a52;
  letter-spacing: 1rpx;
}

.pulse {
  width: 10rpx;
  height: 10rpx;
  border-radius: 50%;
  margin-right: 10rpx;
  background: #c9955f;
  animation: pulse 1.8s ease-in-out infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 0.35;
    transform: scale(0.85);
  }
  50% {
    opacity: 1;
    transform: scale(1.15);
  }
}

/* 当日明细 */
.sessions {
  margin-top: 28rpx;
}

.sess {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding: 13rpx 2rpx;
}

.s-time {
  flex: 1;
  font-size: 21rpx;
  color: #5c4a3a;
  font-family: 'DIN Alternate', Menlo, monospace;
}

.s-right {
  display: flex;
  align-items: baseline;
}

.s-type {
  margin-right: 10rpx;
  font-size: 17rpx;
  letter-spacing: 1rpx;
}

.s-timer {
  color: #8c4f2c;
}

.s-audio {
  color: #7a6a58;
}

.s-micro {
  color: #a9743f;
}

.s-mood {
  margin-right: 12rpx;
  font-size: 18rpx;
  font-family: 'DIN Alternate', Menlo, monospace;
}

.sm-none {
  color: transparent;
}

.sm-low {
  color: #a59a8b;
}

.sm-mid {
  color: #b07a52;
}

.sm-high {
  color: #8c4f2c;
}

.s-dur {
  font-size: 18rpx;
  color: #8a7058;
}

.s-live-text {
  color: #8c4f2c;
}

.empty {
  display: block;
  margin-top: 24rpx;
  font-size: 19rpx;
  color: #9a7f68;
}

/* 月历 */
.cal-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}

.cal-bar {
  display: flex;
  align-items: center;
}

.cal-nav {
  padding: 4rpx 12rpx;
  font-size: 24rpx;
  color: #9a7f68;
}

.cal-month {
  font-size: 18rpx;
  color: #a58d76;
  letter-spacing: 1rpx;
}

.week-head {
  display: flex;
  margin-top: 24rpx;
  padding: 0 2rpx;
}

.wh {
  flex: 1;
  text-align: center;
  font-size: 16rpx;
  color: #b3a08c;
}

.grid {
  display: flex;
  flex-wrap: wrap;
  margin-top: 6rpx;
}

.cell {
  width: 14.28%;
  height: 76rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 16rpx;
}

.cell.out-month {
  opacity: 0.28;
}

.cell .cd {
  font-size: 23rpx;
  color: #5c4a3a;
}

.cell.is-today .cd {
  color: #8c4f2c;
  font-weight: 600;
}

.cell.is-selected {
  background: rgba(182, 120, 83, 0.12);
}

.dots {
  display: flex;
  margin-top: 4rpx;
  height: 9rpx;
}

.dots .pt {
  width: 7rpx;
  height: 7rpx;
  margin: 0 2rpx;
}

.cal-today {
  display: block;
  margin-top: 14rpx;
  text-align: right;
  font-size: 17rpx;
  color: #8c4f2c;
  letter-spacing: 1rpx;
}

/* 场景 / 时段 */
.scene-rows {
  margin-top: 8rpx;
}

.sr {
  display: flex;
  align-items: center;
  height: 56rpx;
}

.sr-name {
  flex: none;
  width: 130rpx;
  font-size: 19rpx;
  color: #6a5344;
}

.sr-track {
  flex: 1;
  height: 10rpx;
  margin: 0 14rpx;
  border-radius: 5rpx;
  background: #e0d0ba;
  overflow: hidden;
}

.sr-fill {
  height: 100%;
  border-radius: 5rpx;
  background: linear-gradient(90deg, #d3a37e, #b67853);
}

.sr-count {
  flex: none;
  width: 34rpx;
  text-align: right;
  font-family: 'DIN Alternate', Menlo, monospace;
  font-size: 18rpx;
  color: #a08a74;
}

.scene-empty {
  display: block;
  margin-top: 18rpx;
  font-size: 19rpx;
  color: #9a7f68;
}

.sub-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-top: 32rpx;
  padding-top: 24rpx;
  border-top: 2rpx solid rgba(182, 120, 83, 0.1);
  font-size: 19rpx;
  color: #8a6a52;
}

.sub-hint {
  font-size: 17rpx;
  color: #9a7f68;
}

.foot-text {
  display: block;
  margin-top: 12rpx;
  text-align: center;
  font-size: 17rpx;
  color: #9a7f68;
  letter-spacing: 1rpx;
}

/* 14 天柱 */
.cnt-bars {
  display: flex;
  align-items: flex-end;
  margin-top: 20rpx;
}

.cnt-col {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.cnt-bar-wrap {
  width: 58%;
  height: 96rpx;
  display: flex;
  align-items: flex-end;
}

.cnt-bar {
  width: 100%;
  border-radius: 4rpx 4rpx 2rpx 2rpx;
}

.cnt-day {
  margin-top: 8rpx;
  font-size: 15rpx;
  color: #9a7f68;
}

/* 安定度 */
.mood-main {
  display: flex;
  align-items: baseline;
  margin-top: 22rpx;
}

.mood-num {
  font-family: 'DIN Alternate', 'SF Pro Display', Menlo, monospace;
  font-size: 50rpx;
  font-weight: 300;
  color: #4a3527;
}

.mood-unit {
  margin-left: 8rpx;
  font-size: 20rpx;
  color: #a58d76;
}

.mood-lift {
  margin-left: 18rpx;
  font-size: 18rpx;
  letter-spacing: 1rpx;
}

.mood-lift.up {
  color: #8c4f2c;
}

.mood-lift.down {
  color: #a59a8b;
}

.mood-lift.flat {
  color: #b3a08c;
}

.mood-empty {
  font-size: 19rpx;
  color: #b3a08c;
}

.mood-sub {
  font-size: 17rpx;
  color: #9a7f68;
  letter-spacing: 1rpx;
  margin-top: 22rpx;
}

.mood-bars {
  display: flex;
  align-items: flex-end;
  margin-top: 12rpx;
}

.mood-col {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.mood-bar-wrap {
  width: 58%;
  height: 90rpx;
  display: flex;
  align-items: flex-end;
}

.mood-bar {
  width: 100%;
  border-radius: 4rpx 4rpx 2rpx 2rpx;
}

.mood-day {
  margin-top: 8rpx;
  font-size: 15rpx;
  color: #9a7f68;
}

/* 觉察 */
.note-item {
  padding: 18rpx 0;
  border-bottom: 2rpx solid rgba(182, 120, 83, 0.1);
}

.note-item:last-child {
  border-bottom: none;
}

.note-meta {
  display: flex;
  align-items: center;
  margin-bottom: 6rpx;
}

.note-date {
  font-family: 'DIN Alternate', Menlo, monospace;
  font-size: 16rpx;
  color: #b3a08c;
}

.note-scene {
  margin-left: 10rpx;
  font-size: 17rpx;
  color: #a58d76;
}

.note-sense {
  margin-left: 10rpx;
  font-size: 16rpx;
  color: #8c4f2c;
}

.note-text {
  display: block;
  font-size: 23rpx;
  line-height: 1.7;
  color: #5c4a3a;
}

/* 页脚 */
.foot {
  margin-top: 44rpx;
  padding-top: 28rpx;
  border-top: 2rpx solid rgba(182, 120, 83, 0.12);
}

.foot-row {
  display: flex;
  align-items: baseline;
  padding: 12rpx 0;
}

.foot-label {
  flex: none;
  width: 110rpx;
  font-size: 18rpx;
  color: #a08a74;
  letter-spacing: 2rpx;
}

.foot-code {
  flex: 1;
  font-family: 'DIN Alternate', Menlo, monospace;
  font-size: 21rpx;
  letter-spacing: 3rpx;
  color: #8c4f2c;
}

.foot-act {
  flex: none;
  font-size: 17rpx;
  color: #8c4f2c;
  letter-spacing: 1rpx;
}

.foot-tip {
  display: block;
  font-size: 16rpx;
  color: #b3a08c;
  line-height: 1.6;
}

.foot-bind {
  margin-top: 18rpx;
  font-size: 17rpx;
  color: #8c4f2c;
  letter-spacing: 1rpx;
  text-decoration: underline;
}

.foot-export {
  margin-top: 14rpx;
}

.foot-export .foot-label {
  color: #8c4f2c;
}

.bind-row {
  display: flex;
  align-items: center;
  margin-top: 16rpx;
}

.bind-input {
  flex: 1;
  height: 64rpx;
  line-height: 64rpx;
  padding: 0 22rpx;
  box-sizing: border-box;
  border: none;
  border-radius: 32rpx;
  background: rgba(255, 250, 240, 0.9);
  font-size: 22rpx;
  color: #4a3527;
  letter-spacing: 3rpx;
}

.bind-ph {
  color: #c0b0a0;
  letter-spacing: 1rpx;
}

.bind-ok {
  flex: none;
  margin-left: 18rpx;
  font-size: 19rpx;
  color: #8c4f2c;
  letter-spacing: 2rpx;
}

.bind-hint {
  display: block;
  margin-top: 12rpx;
  font-size: 16rpx;
  color: #b3a08c;
  line-height: 1.6;
}

/* ===== 长按修改面板 ===== */
.mask {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 40;
  display: flex;
  align-items: flex-end;
  background: rgba(58, 42, 30, 0.36);
  backdrop-filter: blur(6px);
}

.sheet {
  width: 100%;
  max-height: 88vh;
  overflow-y: auto;
  padding: 40rpx 40rpx calc(44rpx + env(safe-area-inset-bottom));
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

.sheet-kicker {
  display: block;
  text-align: center;
  font-size: 20rpx;
  color: #a58d76;
  letter-spacing: 3rpx;
}

.am-row {
  display: flex;
  align-items: center;
  margin-top: 26rpx;
  padding: 4rpx 6rpx;
}

.am-label {
  flex: 0 0 auto;
  margin-right: 16rpx;
  font-size: 20rpx;
  color: #9a8672;
  letter-spacing: 2rpx;
}

.am-slider {
  flex: 1;
  margin: 0 10rpx;
}

.am-num {
  flex: 0 0 auto;
  min-width: 44rpx;
  text-align: right;
  font-family: 'DIN Alternate', Menlo, monospace;
  font-size: 32rpx;
  color: #8c4f2c;
}

.edit-scenes {
  margin-top: 26rpx;
  white-space: nowrap;
}

.chip {
  display: inline-flex;
  align-items: center;
  margin-right: 10rpx;
  padding: 10rpx 26rpx;
  border-radius: 999rpx;
  border: 2rpx solid rgba(182, 120, 83, 0.2);
}

.chip-on {
  background: rgba(182, 120, 83, 0.16);
  border-color: rgba(182, 120, 83, 0.5);
}

.chip-text {
  font-size: 21rpx;
  color: #8a6a52;
  letter-spacing: 2rpx;
}

.note-input {
  display: block;
  width: 100%;
  height: 82rpx;
  margin-top: 24rpx;
  padding: 0 26rpx;
  box-sizing: border-box;
  border: none;
  border-radius: 41rpx;
  background: #fff;
  font-size: 23rpx;
  color: #4a3527;
}

.note-ph {
  color: #c0b0a0;
  font-size: 21rpx;
}

.actions {
  display: flex;
  align-items: center;
  margin-top: 30rpx;
}

.skip {
  flex: 0 0 auto;
  padding: 20rpx 24rpx 20rpx 0;
  font-size: 23rpx;
  color: #9a8672;
  letter-spacing: 2rpx;
}

.skip:active {
  opacity: 0.7;
}

.del {
  flex: 0 0 auto;
  padding: 20rpx 26rpx 20rpx 0;
  font-size: 22rpx;
  color: #a2603a;
  letter-spacing: 2rpx;
}

.ok {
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
</style>
