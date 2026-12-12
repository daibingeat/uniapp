/**
 * 生活场景与觉察通道
 *
 * 「此刻」页用来选场景，记录页用来还原中文名，两处共用一份，避免文案漂移。
 * 内置六个场景覆盖不了真实生活，所以允许最多三个自定义场景：
 * 存本地，云端只记 `c:` 前缀的名字，换设备后仍能显示。
 */

const CUSTOM_KEY = 'zn-scene-customs'
const MAX_CUSTOM = 3
const NAME_MAX = 8

export const SCENES = [
  { key: 'commute', name: '通勤', hint: '车里、地铁上' },
  { key: 'work', name: '工位', hint: '开会前' },
  { key: 'meal', name: '吃饭', hint: '前三口' },
  { key: 'home', name: '回家', hint: '开门那一下' },
  { key: 'child', name: '带娃', hint: '孩子睡着后' },
  { key: 'sleep', name: '睡前', hint: '关灯前' },
]

export const SENSES = [
  { key: 'see', name: '看见' },
  { key: 'hear', name: '听见' },
  { key: 'body', name: '身体' },
]

/** 场景名规整：去掉空白，最多 8 个字 */
export function cleanSceneName(v) {
  return Array.from(String(v == null ? '' : v).replace(/\s+/g, '')).slice(0, NAME_MAX).join('')
}

/** 本机自定义场景：[{ key: 'c:接孩子', name: '接孩子', hint: '校门口' }] */
export function getCustomScenes() {
  try {
    const raw = uni.getStorageSync(CUSTOM_KEY)
    if (!Array.isArray(raw)) return []
    return raw
      .filter((s) => s && s.key && String(s.key).indexOf('c:') === 0)
      .slice(0, MAX_CUSTOM)
  } catch (e) {
    return []
  }
}

function saveCustomScenes(list) {
  try {
    uni.setStorageSync(CUSTOM_KEY, list)
  } catch (e) {}
}

/**
 * 新增一个自定义场景。同名不重复添加，最多三个。
 * @returns {{ok:boolean, reason?:string, list:Array}}
 */
export function addCustomScene(name) {
  const clean = cleanSceneName(name)
  if (!clean) return { ok: false, reason: 'empty', list: getCustomScenes() }
  const key = 'c:' + clean
  const list = getCustomScenes()
  if (list.some((s) => s.key === key)) return { ok: false, reason: 'dup', list }
  if (list.length >= MAX_CUSTOM) return { ok: false, reason: 'full', list }
  const next = list.concat([{ key, name: clean, hint: clean }])
  saveCustomScenes(next)
  return { ok: true, list: next }
}

/** 删掉一个自定义场景 */
export function removeCustomScene(key) {
  const next = getCustomScenes().filter((s) => s.key !== key)
  saveCustomScenes(next)
  return next
}

/** 内置 + 自定义，给「此刻」页横滑用（自定义项带 custom 标记，长按可删） */
export function allScenes() {
  return SCENES.concat(
    getCustomScenes().map((s) => Object.assign({}, s, { custom: true }))
  )
}

/** 场景 key → 中文名（'now' 是主按钮「此刻」，c: 前缀是自定义场景） */
export function sceneName(key) {
  if (!key || key === 'now') return '此刻'
  if (String(key).indexOf('c:') === 0) return String(key).slice(2) || '此刻'
  const hit = SCENES.find((s) => s.key === key)
  return hit ? hit.name : '此刻'
}

/** 觉察通道 key → 中文名 */
export function senseName(key) {
  const hit = SENSES.find((s) => s.key === key)
  return hit ? hit.name : ''
}

/** 场景 key → 卡片副标题（自定义场景就用名字本身） */
export function sceneHint(key) {
  const hit = SCENES.find((s) => s.key === key)
  if (hit) return hit.hint
  return sceneName(key)
}