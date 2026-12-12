<template>
  <view class="page">
    <view class="bg">
      <view class="glow glow-a"></view>
      <view class="glow glow-b"></view>
    </view>

    <scroll-view class="body" scroll-y>
      <view class="head">
        <text class="date">{{ dateText }}</text>
      </view>

      <view class="gatha">
        <text class="gatha-mark">「</text>
        <text class="gatha-text">{{ gatha }}</text>
        <text class="gatha-mark">」</text>
      </view>

      <view class="hero" :style="heroStyle" hover-class="hero-hover" @click="startMicro('now')">
        <view class="hero-ring"></view>
        <view class="hero-core">
          <text class="hero-title">回来</text>
          <text class="hero-sub">三次呼吸 · 30 秒</text>
        </view>
      </view>

      <view v-if="guide" class="guide">轻点，三次呼吸，30 秒</view>

      <view class="today">
        <text class="today-num">{{ todayCount }}</text>
        <text class="today-label">次回来 · 今天</text>
      </view>
      <view v-if="todaySplit" class="today-split">{{ todaySplit }}</view>

      <view class="quick-entry" hover-class="quick-hover" @click="openQuick">
        <text class="quick-dot"></text>
        <text class="quick-text">记一下此刻</text>
        <text class="quick-hint">不用呼吸 · 五秒</text>
      </view>

      <view class="section">
        <view class="section-head">
          <text class="section-title">生活里的锚点</text>
          <text class="section-hint">想起了就停 30 秒</text>
        </view>
        <scroll-view class="scenes" scroll-x>
          <view
            v-for="s in scenes"
            :key="s.key"
            class="scene"
            :class="s.custom ? 'scene-custom' : ''"
            hover-class="scene-hover"
            @click="startMicro(s.key)"
            @longpress="onSceneLong(s)"
          >
            <text class="scene-name">{{ s.name }}</text>
            <text class="scene-hint">{{ s.hint }}</text>
          </view>
          <view class="scene scene-add" hover-class="scene-hover" @click="openSceneEdit">
            <text class="scene-add-mark">＋</text>
            <text class="scene-hint">自己的场景</text>
          </view>
        </scroll-view>
      </view>

      <view class="entries-card">
        <view class="entry" hover-class="entry-hover" @click="goTimer">
          <text class="entry-title">坐下来</text>
          <text class="entry-sub">10 分钟起，可分段</text>
        </view>
        <view class="entry-div"></view>
        <view class="entry" hover-class="entry-hover" @click="goAudio">
          <text class="entry-title">听一段</text>
          <text class="entry-sub">10–20 分钟引导</text>
        </view>
      </view>

      <view v-if="last" class="last-card">
        <text class="last-label">上一次回来</text>
        <text class="last-main">{{ last.time }} · {{ last.scene }}</text>
        <text v-if="last.recall" class="last-sub">觉察到走神又回来 {{ last.recall }} 次</text>
      </view>
    </scroll-view>

    <view class="foot-note">正念不在垫子上，在生活里</view>

    <!-- 呼吸浮层：三口气 -->
    <view v-if="phase === 'breath'" class="breath-mask">
      <view class="breath-inner">
        <text class="breath-scene">{{ sceneLabel }}</text>
        <text class="breath-left">{{ leftSec }} 秒</text>

        <view class="breath-stage">
          <view class="halo"></view>
          <view class="halo-core">
            <text class="breath-word">{{ breathWord }}</text>
          </view>
        </view>

        <view class="recall" hover-class="recall-hover" @click="onRecall">
          <text class="recall-num">{{ recall }}</text>
          <text class="recall-label">回来了</text>
        </view>
        <text class="breath-tip">走神了？按一下，就算回来一次</text>
        <text class="breath-quit" @click="quitBreath">结束</text>
      </view>
    </view>

    <!-- 结束小结 -->
    <view v-if="phase === 'summary'" class="mask">
      <view class="sheet">
        <text class="sheet-kicker">{{ sceneLabel }} · {{ durText }}</text>
        <view class="sum-num-row">
          <text class="sum-num">{{ recall }}</text>
          <text class="sum-unit">次</text>
        </view>
        <text class="sum-line">回来一次，就是一次正念</text>

        <view class="am-row">
          <text class="am-label">此刻安定</text>
          <slider
            class="am-slider"
            :value="mood"
            :min="0"
            :max="10"
            :step="1"
            activeColor="#b07a52"
            backgroundColor="rgba(182,120,83,0.2)"
            block-size="22"
            @changing="onMoodChange"
            @change="onMoodChange"
          />
          <text class="am-num">{{ mood }}</text>
        </view>

        <view class="sense-row">
          <view
            v-for="s in senses"
            :key="s.key"
            class="chip"
            :class="sense === s.key ? 'chip-on' : ''"
            @click="pickSense(s.key)"
          >
            <text class="chip-text">{{ s.name }}</text>
          </view>
        </view>

        <input
          class="note-input"
          v-model="note"
          :maxlength="40"
          placeholder="一句话：此刻看见或听见了什么"
          placeholder-class="note-ph"
          :adjust-position="true"
        />

        <view class="actions">
          <text class="skip" @click="save(false)">不写了</text>
          <view class="ok" hover-class="ok-hover" @click="save(true)">记下</view>
        </view>
      </view>
    </view>

    <!-- 「记一下」：不做呼吸，五秒记下此刻的状态与一句话 -->
    <view v-if="phase === 'quick'" class="mask">
      <view class="sheet sheet-quick">
        <text class="sheet-kicker">{{ quickSceneName }} · 此刻</text>
        <view class="sum-num-row">
          <text class="sum-num">{{ quickMood }}</text>
          <text class="sum-unit">/ 10</text>
        </view>
        <text class="sum-line">{{ quickBandText }}</text>

        <view class="am-row">
          <text class="am-label">安定</text>
          <slider
            class="am-slider"
            :value="quickMood"
            :min="0"
            :max="10"
            :step="1"
            activeColor="#b07a52"
            backgroundColor="rgba(182,120,83,0.2)"
            block-size="22"
            @changing="onQuickMood"
            @change="onQuickMood"
          />
          <text class="am-num">{{ quickMood }}</text>
        </view>
        <view class="mood-anchor">
          <text>0 焦躁难安</text>
          <text>5 平常</text>
          <text>10 通透安住</text>
        </view>

        <scroll-view class="quick-scenes" scroll-x>
          <view
            v-for="s in scenes"
            :key="s.key"
            class="chip"
            :class="quickScene === s.key ? 'chip-on' : ''"
            @click="quickScene = s.key"
          >
            <text class="chip-text">{{ s.name }}</text>
          </view>
        </scroll-view>

        <input
          class="note-input"
          v-model="quickNote"
          :maxlength="40"
          placeholder="一句话：此刻在哪、在做什么"
          placeholder-class="note-ph"
          :adjust-position="true"
        />

        <view class="actions">
          <text class="skip" @click="phase = ''">不记了</text>
          <view class="ok" hover-class="ok-hover" @click="saveQuick">记下</view>
        </view>
      </view>
    </view>

    <!-- 自定义锚点 -->
    <view v-if="phase === 'sceneEdit'" class="mask">
      <view class="sheet">
        <text class="sheet-kicker">生活里的锚点</text>
        <text class="sum-line">写一个你常常经过的地方或时刻</text>
        <input
          class="note-input"
          v-model="editName"
          :maxlength="8"
          placeholder="比如：接孩子、开会前、夜里醒来"
          placeholder-class="note-ph"
          :adjust-position="true"
        />
        <view v-if="customScenes.length" class="manage">
          <view v-for="s in customScenes" :key="s.key" class="manage-row">
            <text class="manage-name">{{ s.name }}</text>
            <text class="manage-del" @click="delScene(s)">删除</text>
          </view>
        </view>
        <view class="actions">
          <text class="skip" @click="phase = ''">取消</text>
          <view class="ok" hover-class="ok-hover" @click="saveScene">加上</view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { addPractice, localSince, startOfDay, dateKey, queryRange } from '../../common/practice-log.js'
import { playChime } from '../../common/chime.js'
import {
  SENSES,
  allScenes,
  getCustomScenes,
  addCustomScene,
  removeCustomScene,
  cleanSceneName,
  sceneName,
  sceneHint,
} from '../../common/scenes.js'

/** 三次呼吸：吸气 4 秒 + 呼气 6 秒，一轮 10 秒 */
const CYCLE_MS = 10000
const BREATH_MS = CYCLE_MS * 3

/** 每日一偈：不喊口号，只说一件具体的事 */
const GATHAS = [
  '洗碗时，只洗碗。',
  '开门的那一下，先别急着进去。',
  '等电梯时，脚跟踩实。',
  '吃饭的前三口，只吃饭。',
  '走神了，回来就好。',
  '手机响之前，先呼吸一次。',
  '孩子说话时，先听完。',
  '水烧开之前，站一会儿。',
  '出门前，看一眼天。',
  '坐下时，感觉椅子。',
  '生气时，先数三次呼吸。',
  '洗澡时，感觉水。',
  '走路时，知道自己在走。',
  '关灯后，听一会儿黑。',
  '端起杯子，先闻一下。',
  '打字之前，松一下肩。',
  '排队时，不必看手机。',
  '听见声音，不必追。',
  '此刻，只有此刻。',
  '心乱时，先不急着修。',
  '呼吸不必完美。',
  '一天里，回来几次就够。',
  '不必等安静，才叫安住。',
  '慢一点，不是落后。',
  '看见念头，它就轻了。',
  '困了就困，知道就好。',
]

export default {
  data() {
    return {
      dateText: '',
      gatha: GATHAS[0],
      heroSize: 200,
      todayCount: 0,
      todaySplit: '',
      last: null,
      scenes: allScenes(),
      senses: SENSES,
      guide: false,
      phase: '',
      scene: 'now',
      recall: 0,
      leftSec: 30,
      breathWord: '吸气',
      sense: '',
      note: '',
      mood: 5,
      durMs: 0,
      startAt: 0,
      // 快记
      quickMood: 5,
      quickNote: '',
      quickScene: 'now',
      // 自定义锚点
      customScenes: [],
      editName: '',
    }
  },

  computed: {
    sceneLabel() {
      return sceneName(this.scene)
    },

    quickSceneName() {
      return sceneName(this.quickScene)
    },

    /** 安定度 → 一句不带评判的描述 */
    quickBandText() {
      const v = this.quickMood
      if (v <= 3) return '现在还乱着，知道就好'
      if (v <= 6) return '平常的一天'
      return '此刻是安稳的'
    },

    durText() {
      const sec = Math.round(this.durMs / 1000)
      if (sec < 60) return sec + ' 秒'
      const min = Math.floor(sec / 60)
      const rest = sec % 60
      return rest ? min + ' 分 ' + rest + ' 秒' : min + ' 分钟'
    },

    heroStyle() {
      const s = this.heroSize
      return 'width:' + s + 'px;height:' + s + 'px'
    },
  },

  onLoad() {
    this._tick = null
    this.scenes = allScenes()
    this.customScenes = getCustomScenes()
    const now = new Date()
    const week = ['日', '一', '二', '三', '四', '五', '六'][now.getDay()]
    this.dateText = now.getMonth() + 1 + ' 月 ' + now.getDate() + ' 日 · 周' + week
    this.gatha = GATHAS[this.dayIndex(now) % GATHAS.length]
    // 大圆按屏高缩放：小屏不挤，长屏不空
    const info = uni.getSystemInfoSync()
    const w = info.windowWidth || 375
    const h = info.windowHeight || 667
    this.heroSize = Math.round(Math.min(w * 0.62, Math.max(196, h * 0.3)))
    // 首次进来给一行说明，只出现一次
    try {
      this.guide = !uni.getStorageSync('zn-guide-now')
      if (this.guide) uni.setStorageSync('zn-guide-now', 1)
    } catch (e) {}
    if (this.guide) {
      setTimeout(() => {
        this.guide = false
      }, 3600)
    }
    this.mood = Number(uni.getStorageSync('zn-last-mood')) || 5
    this.quickMood = this.mood
  },

  onShow() {
    this.loadToday()
    this.pullCloud()
    // 呼吸中被切走再回来：已超时就直接收尾
    if (this.phase === 'breath' && Date.now() - this.startAt >= BREATH_MS) {
      this.finishBreath()
    } else if (this.phase === 'breath') {
      this.startTick()
    }
  },

  onHide() {
    this.stopTick()
  },

  onUnload() {
    this.stopTick()
  },

  methods: {
    /** 用自然日序号挑偈语，同一天不变 */
    dayIndex(d) {
      const start = new Date(d.getFullYear(), 0, 1).getTime()
      return Math.floor((startOfDay(d.getTime()) - start) / 86400000)
    },

  loadToday() {
    const from = startOfDay(Date.now())
    const all = localSince(0)
      .slice()
      .sort((a, b) => a.start - b.start)
    const today = all.filter((l) => l.start >= from)
    this.todayCount = today.length

    // 与记录页同一口径：坐多久、听多久、回来几次
    let timer = 0
    let audio = 0
    let micro = 0
    today.forEach((l) => {
      if (l.type === 'timer') timer += l.dur || 0
      else if (l.type === 'audio') audio += l.dur || 0
      else micro += 1
    })
    const parts = []
    if (timer) parts.push('坐 ' + Math.round(timer / 60000) + ' 分钟')
    if (audio) parts.push('听 ' + Math.round(audio / 60000) + ' 分钟')
    if (micro) parts.push('回来 ' + micro + ' 次')
    this.todaySplit = parts.join(' · ')

    // 「上一次回来」只认生活里的那一次，不拿坐下/听一段顶替
    const micros = all.filter((l) => l.type === 'micro')
    const rec = micros.length ? micros[micros.length - 1] : null
    this.last = rec
      ? {
          time: this.stamp(rec.start),
          scene: sceneName(rec.scene),
          recall: rec.recall || 0,
        }
      : null
  },

  /** 静默把最近一周的云端记录并进本地：换过手机也能看到今天 */
  pullCloud() {
    const now = Date.now()
    if (this._pulledAt && now - this._pulledAt < 5 * 60000) return
    this._pulledAt = now
    queryRange(startOfDay(now) - 6 * 86400000, now + 60000, () => {
      this.loadToday()
    })
  },

    /** 时间戳 → 今天 10:20 / 昨天 10:20 / 12.10 10:20 */
    stamp(ms) {
      const d = new Date(ms)
      const now = new Date()
      const hm =
        (d.getHours() < 10 ? '0' : '') + d.getHours() + ':' + (d.getMinutes() < 10 ? '0' : '') + d.getMinutes()
      const same = dateKey(ms) === dateKey(Date.now())
      if (same) return hm
      const y = new Date(startOfDay(Date.now()) - 86400000)
      if (d.getFullYear() === y.getFullYear() && d.getMonth() === y.getMonth() && d.getDate() === y.getDate()) {
        return '昨天 ' + hm
      }
      return d.getMonth() + 1 + '.' + d.getDate() + ' ' + hm
    },

    /* ---------- 微练习 ---------- */
    startMicro(scene) {
      if (this.phase) return
      this.scene = scene || 'now'
      this.recall = 0
      this.sense = ''
      this.note = ''
      this.leftSec = Math.round(BREATH_MS / 1000)
      this.breathWord = '吸气'
      this.startAt = Date.now()
      this.phase = 'breath'
      playChime('start')
      this.startTick()
    },

    startTick() {
      this.stopTick()
      this._tick = setInterval(() => this.updateBreath(), 100)
    },

    stopTick() {
      if (this._tick) {
        clearInterval(this._tick)
        this._tick = null
      }
    },

    updateBreath() {
      const elapsed = Date.now() - this.startAt
      if (elapsed >= BREATH_MS) {
        this.finishBreath()
        return
      }
      const left = Math.ceil((BREATH_MS - elapsed) / 1000)
      if (left !== this.leftSec) this.leftSec = left
      const word = elapsed % CYCLE_MS < 4000 ? '吸气' : '呼气'
      if (word !== this.breathWord) this.breathWord = word
    },

    finishBreath() {
      if (this.phase !== 'breath') return
      this.stopTick()
      this.durMs = Math.max(1000, Date.now() - this.startAt)
      this.phase = 'summary'
      playChime('end')
    },

    /** 提前结束：不足 10 秒不计入统计，也不问感受 */
    quitBreath() {
      if (Date.now() - this.startAt < 10000) {
        this.stopTick()
        this.phase = ''
        uni.showToast({ title: '不足 10 秒，未计入', icon: 'none' })
        return
      }
      this.finishBreath()
    },

    onRecall() {
      this.recall += 1
    },

    pickSense(key) {
      this.sense = this.sense === key ? '' : key
    },

save(withNote) {
      const rids = addPractice('micro', this.startAt, this.durMs, {
        scene: this.scene,
        recall: this.recall,
        sense: withNote ? this.sense : '',
        note: withNote ? this.note : '',
        mood: this.mood,
      })
      this.rememberMood(this.mood)
      this.phase = ''
      this.note = ''
      this.sense = ''
      this.loadToday()
      uni.showToast({ title: rids.length ? '已记下' : '未计入统计', icon: 'none' })
    },

    /* ---------- 「记一下」快记 ---------- */
    openQuick() {
      if (this.phase) return
      this.quickScene = 'now'
      this.quickNote = ''
      this.phase = 'quick'
    },

    onQuickMood(e) {
      const v = e && e.detail ? Number(e.detail.value) : NaN
      if (Number.isFinite(v)) this.quickMood = Math.max(0, Math.min(10, Math.round(v)))
    },

    onMoodChange(e) {
      const v = e && e.detail ? Number(e.detail.value) : NaN
      if (Number.isFinite(v)) this.mood = Math.max(0, Math.min(10, Math.round(v)))
    },

    saveQuick() {
      const rids = addPractice('micro', Date.now(), 0, {
        quick: 1,
        scene: this.quickScene,
        mood: this.quickMood,
        note: this.quickNote,
      })
      this.rememberMood(this.quickMood)
      this.phase = ''
      this.quickNote = ''
      this.loadToday()
      uni.showToast({ title: rids.length ? '已记下此刻' : '没记下来，再试一次', icon: 'none' })
    },

    /** 记住上一次的分数，下次默认沿用，少拖一次滑杆 */
    rememberMood(v) {
      try {
        uni.setStorageSync('zn-last-mood', v)
      } catch (e) {}
    },

    /* ---------- 自定义锚点 ---------- */
    openSceneEdit() {
      if (this.phase) return
      this.editName = ''
      this.customScenes = getCustomScenes()
      this.phase = 'sceneEdit'
    },

    saveScene() {
      const res = addCustomScene(this.editName)
      if (!res.ok) {
        if (res.reason === 'full') uni.showToast({ title: '最多三个自己的场景', icon: 'none' })
        else if (res.reason === 'dup') uni.showToast({ title: '已经有一个了', icon: 'none' })
        else uni.showToast({ title: '写一个名字', icon: 'none' })
        return
      }
      this.customScenes = res.list
      this.scenes = allScenes()
      this.phase = ''
      uni.showToast({ title: '已加上', icon: 'none' })
    },

    delScene(s) {
      const name = s && s.name ? s.name : ''
      uni.showModal({
        title: '删掉这个锚点？',
        content: name,
        confirmText: '删掉',
        cancelText: '留着',
        success: (r) => {
          if (!r.confirm) return
          this.customScenes = removeCustomScene(s.key)
          this.scenes = allScenes()
          if (this.quickScene === s.key) this.quickScene = 'now'
        },
      })
    },

    /** 长按自定义锚点可以删；内置的不动 */
    onSceneLong(s) {
      if (s && s.custom) this.delScene(s)
    },

    /* ---------- 去别的页 ---------- */
    goTimer() {
      uni.switchTab({ url: '/pages/timer/timer' })
    },

    goAudio() {
      uni.switchTab({ url: '/pages/audio/audio' })
    },
  },
}
</script>

<style>
/* ===== 纸感底色：与练习页同一套宣纸→陶土渐变 ===== */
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
  flex: 1;
  min-height: 0;
  box-sizing: border-box;
  padding: 24rpx 40rpx calc(96rpx + env(safe-area-inset-bottom));
}

.head {
  display: flex;
  justify-content: center;
}

.date {
  font-size: 22rpx;
  color: #a08a74;
  letter-spacing: 3rpx;
}

/* 今日一偈 */
.gatha {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  margin-top: 34rpx;
  padding: 0 10rpx;
}

.gatha-mark {
  font-size: 26rpx;
  color: #c9b7a2;
  line-height: 1.6;
}

.gatha-text {
  margin: 0 8rpx;
  font-size: 32rpx;
  line-height: 1.7;
  color: #6a5344;
  letter-spacing: 2rpx;
  text-align: center;
}

/* 主按钮「回来」：尺寸由屏幕高度决定，见 heroStyle */
.hero {
  position: relative;
  margin: 40rpx auto 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-ring {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 42%, #fdf8ee 0%, #f6ecdc 58%, #ecdcc7 100%);
  box-shadow: 0 18rpx 50rpx rgba(166, 112, 74, 0.18), 0 0 0 2rpx rgba(255, 255, 255, 0.7) inset;
}

.hero-core {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.hero-title {
  font-size: 52rpx;
  letter-spacing: 12rpx;
  color: #8c4f2c;
  padding-left: 12rpx;
}

.hero-sub {
  margin-top: 16rpx;
  font-size: 21rpx;
  letter-spacing: 2rpx;
  color: #a58d76;
}

.hero-hover .hero-ring {
  transform: scale(0.985);
  box-shadow: 0 10rpx 34rpx rgba(166, 112, 74, 0.16), 0 0 0 2rpx rgba(255, 255, 255, 0.7) inset;
}

.today {
  display: flex;
  align-items: baseline;
  justify-content: center;
  margin-top: 26rpx;
}

.today-num {
  font-family: 'DIN Alternate', 'SF Pro Display', Menlo, monospace;
  font-size: 46rpx;
  color: #6a5344;
}

.today-label {
  margin-left: 10rpx;
  font-size: 21rpx;
  color: #a08a74;
  letter-spacing: 2rpx;
}

/* 与记录页同一口径：坐多久、听多久、回来几次 */
.today-split {
  margin-top: 10rpx;
  text-align: center;
  font-size: 19rpx;
  color: #a58d76;
  letter-spacing: 1rpx;
}

/* 首次进来的一行说明，3 秒后淡出 */
.guide {
  margin-top: 20rpx;
  text-align: center;
  font-size: 20rpx;
  color: #a58d76;
  letter-spacing: 2rpx;
  animation: guide-in 0.5s ease-out;
}

@keyframes guide-in {
  from {
    opacity: 0;
    transform: translateY(-6rpx);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 「记一下」：不做呼吸的低门槛入口 */
.quick-entry {
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 30rpx auto 0;
  padding: 16rpx 30rpx;
  width: 460rpx;
  box-sizing: border-box;
  border-radius: 44rpx;
  background: rgba(255, 250, 240, 0.62);
  border: 2rpx solid rgba(182, 120, 83, 0.18);
}

.quick-hover {
  background: rgba(255, 250, 240, 0.86);
}

.quick-dot {
  width: 10rpx;
  height: 10rpx;
  margin-right: 14rpx;
  border-radius: 50%;
  background: #b07a52;
}

.quick-text {
  font-size: 23rpx;
  color: #6a5344;
  letter-spacing: 2rpx;
}

.quick-hint {
  margin-left: 14rpx;
  font-size: 18rpx;
  color: #a58d76;
}

/* 生活锚点 */
.section {
  margin-top: 64rpx;
}

.section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding: 0 4rpx;
}

.section-title {
  font-size: 25rpx;
  color: #6a5344;
  letter-spacing: 2rpx;
}

.section-hint {
  font-size: 19rpx;
  color: #9c8b78;
}

.scenes {
  margin-top: 18rpx;
  white-space: nowrap;
  /* 右侧淡出：横滑时卡片不会硬生生被切一半 */
  -webkit-mask-image: linear-gradient(90deg, #000 80%, rgba(0, 0, 0, 0) 100%);
  mask-image: linear-gradient(90deg, #000 80%, rgba(0, 0, 0, 0) 100%);
}

.scene {
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  width: 176rpx;
  height: 132rpx;
  margin-right: 12rpx;
  padding: 0 24rpx;
  box-sizing: border-box;
  border-radius: 26rpx;
  background: rgba(255, 250, 240, 0.7);
  border: 2rpx solid rgba(255, 252, 244, 0.9);
  box-shadow: 0 8rpx 22rpx rgba(166, 112, 74, 0.1);
  vertical-align: top;
}

.scene-hover {
  opacity: 0.86;
}

.scene-name {
  font-size: 27rpx;
  color: #5c4a3a;
  letter-spacing: 2rpx;
}

/* 自己的场景：虚线框，和内置卡分开 */
.scene-custom {
  background: rgba(255, 250, 240, 0.5);
  border-style: dashed;
  border-color: rgba(182, 120, 83, 0.34);
}

.scene-add {
  background: transparent;
  border-style: dashed;
  border-color: rgba(182, 120, 83, 0.28);
  box-shadow: none;
  align-items: center;
}

.scene-add-mark {
  font-size: 34rpx;
  color: #b07a52;
  line-height: 1;
}

.scene-add .scene-hint {
  margin-top: 10rpx;
  font-size: 18rpx;
}

.scene-hint {
  margin-top: 8rpx;
  font-size: 19rpx;
  color: #a58d76;
}

/* 两个入口：一张卡里分两半，避免与上面的锚点卡形成错位网格 */
.entries-card {
  display: flex;
  align-items: stretch;
  margin-top: 40rpx;
  padding: 6rpx 0;
  border-radius: 28rpx;
  background: rgba(255, 250, 240, 0.58);
  border: 2rpx solid rgba(255, 252, 244, 0.8);
}

.entry {
  flex: 1;
  padding: 22rpx 28rpx;
  box-sizing: border-box;
}

.entry-div {
  width: 2rpx;
  margin: 18rpx 0;
  background: rgba(182, 120, 83, 0.24);
}

.entry-hover {
  opacity: 0.86;
}

.entry-title {
  display: block;
  font-size: 27rpx;
  color: #6a5344;
  letter-spacing: 2rpx;
}

.entry-sub {
  display: block;
  margin-top: 8rpx;
  font-size: 19rpx;
  color: #a58d76;
}

/* 上一次回来：给一条时间线索，也让页面下段不至于太空 */
.last-card {
  display: flex;
  flex-direction: column;
  margin-top: 22rpx;
  padding: 20rpx 26rpx;
  border-radius: 24rpx;
  background: rgba(255, 250, 240, 0.44);
}

.last-label {
  font-size: 19rpx;
  color: #a08a74;
  letter-spacing: 2rpx;
}

.last-main {
  margin-top: 8rpx;
  font-size: 24rpx;
  color: #5c4a3a;
  letter-spacing: 1rpx;
}

.last-sub {
  margin-top: 6rpx;
  font-size: 19rpx;
  color: #a2603a;
}

.foot-note {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 2;
  padding: 18rpx 0 calc(18rpx + env(safe-area-inset-bottom));
  text-align: center;
  font-size: 19rpx;
  color: #a5907a;
  letter-spacing: 2rpx;
  background: rgba(240, 232, 219, 0.94);
  border-top: 2rpx solid rgba(182, 120, 83, 0.08);
  pointer-events: none;
}

/* ===== 三口气浮层 ===== */
.breath-mask {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 30;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(180deg, #2e231a 0%, #3d2e22 55%, #2a2018 100%);
}

.breath-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.breath-scene {
  font-size: 24rpx;
  color: #cbb49a;
  letter-spacing: 6rpx;
}

.breath-left {
  margin-top: 12rpx;
  font-size: 20rpx;
  color: #d3bfa6;
  letter-spacing: 2rpx;
}

.breath-stage {
  position: relative;
  width: 480rpx;
  height: 480rpx;
  margin-top: 44rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.halo {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 45%, rgba(214, 178, 137, 0.55) 0%, rgba(178, 128, 84, 0.18) 58%, rgba(120, 80, 48, 0) 100%);
  animation: breathe 10s linear infinite;
}

@keyframes breathe {
  0% {
    transform: scale(0.72);
    opacity: 0.55;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
  100% {
    transform: scale(0.72);
    opacity: 0.55;
  }
}

.halo-core {
  position: relative;
  width: 210rpx;
  height: 210rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at 50% 40%, rgba(255, 246, 232, 0.16) 0%, rgba(255, 246, 232, 0.06) 70%, rgba(255, 246, 232, 0) 100%);
}

.breath-word {
  font-size: 58rpx;
  color: #f0e2cd;
  letter-spacing: 10rpx;
  padding-left: 10rpx;
}

.recall {
  width: 200rpx;
  height: 200rpx;
  border-radius: 50%;
  margin-top: 40rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(240, 226, 205, 0.2);
  border: 2rpx solid rgba(240, 226, 205, 0.64);
  box-shadow: 0 0 0 10rpx rgba(240, 226, 205, 0.07);
}

.recall-hover {
  background: rgba(240, 226, 205, 0.24);
  border-color: rgba(240, 226, 205, 0.78);
}

.recall-num {
  font-family: 'DIN Alternate', Menlo, monospace;
  font-size: 56rpx;
  color: #f0e2cd;
  line-height: 1;
}

.recall-label {
  margin-top: 10rpx;
  font-size: 23rpx;
  color: #e0cdb4;
  letter-spacing: 4rpx;
  padding-left: 4rpx;
}

.breath-tip {
  margin-top: 34rpx;
  font-size: 19rpx;
  color: #d3bfa6;
  letter-spacing: 1rpx;
}

.breath-quit {
  margin-top: 54rpx;
  padding: 14rpx 40rpx;
  font-size: 22rpx;
  color: #e8d8c2;
  letter-spacing: 4rpx;
  border-bottom: 2rpx solid rgba(232, 216, 194, 0.6);
}

/* ===== 小结面板 ===== */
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
  max-height: 88vh;
  overflow-y: auto;
  padding: 40rpx 40rpx calc(44rpx + env(safe-area-inset-bottom));
  box-sizing: border-box;
  border-radius: 40rpx 40rpx 0 0;
  background: #fdf8ee;
  animation: sheet-up 0.24s ease-out;
}

/* 快记面板：不结算，所以数字不必那么大，整体也矮一点 */
.sheet-quick .sum-num {
  font-size: 76rpx;
}

.sheet-quick .sum-num-row {
  margin-top: 10rpx;
}

.sheet-quick .quick-scenes {
  margin-top: 20rpx;
}

.sheet-quick .note-input {
  margin-top: 20rpx;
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
  font-size: 21rpx;
  color: #8d7660;
  letter-spacing: 3rpx;
}

.sum-num-row {
  display: flex;
  align-items: baseline;
  justify-content: center;
  margin-top: 16rpx;
}

.sum-num {
  font-family: 'DIN Alternate', 'SF Pro Display', Menlo, monospace;
  font-size: 108rpx;
  line-height: 1;
  font-weight: 300;
  color: #8c4f2c;
}

.sum-unit {
  margin-left: 12rpx;
  font-size: 28rpx;
  color: #a58d76;
}

.sum-line {
  display: block;
  margin-top: 14rpx;
  text-align: center;
  font-size: 23rpx;
  color: #7c6553;
  letter-spacing: 2rpx;
}

/* 小结与快记里的安定度：一行放下，滑动时数字跟着走 */
.am-row {
  display: flex;
  align-items: center;
  margin-top: 26rpx;
  padding: 4rpx 6rpx;
}

.am-label {
  flex: 0 0 auto;
  margin-right: 16rpx;
  font-size: 21rpx;
  color: #9a8672;
  letter-spacing: 2rpx;
}

.am-slider {
  flex: 1;
  margin: 0 10rpx;
}

.am-num {
  flex: 0 0 auto;
  min-width: 46rpx;
  text-align: right;
  font-family: 'DIN Alternate', 'SF Pro Display', Menlo, monospace;
  font-size: 34rpx;
  color: #8c4f2c;
}

/* 滑杆下面的三个锚点，只在快记里出现 */
.mood-anchor {
  display: flex;
  justify-content: space-between;
  margin: 4rpx 18rpx 0;
  font-size: 19rpx;
  color: #a08a74;
}

/* 快记里的场景：横滑，少占高度；右侧淡出提示还能滑 */
.quick-scenes {
  margin-top: 26rpx;
  white-space: nowrap;
  -webkit-mask-image: linear-gradient(90deg, #000 84%, rgba(0, 0, 0, 0) 100%);
  mask-image: linear-gradient(90deg, #000 84%, rgba(0, 0, 0, 0) 100%);
}

.quick-scenes .chip {
  display: inline-flex;
  align-items: center;
  margin-right: 12rpx;
}

/* 自定义锚点管理 */
.manage {
  margin-top: 18rpx;
  border-top: 2rpx solid rgba(182, 120, 83, 0.1);
}

.manage-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 6rpx;
  border-bottom: 2rpx solid rgba(182, 120, 83, 0.08);
}

.manage-name {
  font-size: 24rpx;
  color: #6a5344;
  letter-spacing: 2rpx;
}

.manage-del {
  font-size: 21rpx;
  color: #a2603a;
}

.sense-row {
  display: flex;
  justify-content: center;
  margin-top: 36rpx;
}

.chip {
  margin: 0 8rpx;
  padding: 12rpx 30rpx;
  border-radius: 999rpx;
  background: rgba(182, 120, 83, 0.08);
  border: 2rpx solid rgba(182, 120, 83, 0.18);
}

.chip-on {
  background: rgba(182, 120, 83, 0.3);
  border-color: rgba(162, 96, 58, 0.72);
}

.chip-on .chip-text {
  color: #6a4630;
}

.chip-text {
  font-size: 23rpx;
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
  font-size: 24rpx;
  color: #4a3527;
}

.note-ph {
  color: #c0b0a0;
  font-size: 22rpx;
}

.actions {
  display: flex;
  align-items: center;
  margin-top: 30rpx;
}

.skip {
  flex: 0 0 auto;
  padding: 20rpx 24rpx 20rpx 0;
  font-size: 24rpx;
  color: #9a8672;
  letter-spacing: 2rpx;
}

.skip:active {
  opacity: 0.7;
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
  box-shadow: 0 10rpx 22rpx rgba(168, 100, 61, 0.26);
}

.ok-hover {
  opacity: 0.9;
}
</style>
