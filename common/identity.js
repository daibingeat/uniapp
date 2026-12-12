/**
 * 设备归属码（同步码）
 *
 * 用途：练习记录按「同步码」隔离，避免不同用户的数据混在一起。
 * 生成：首次启动随机生成 8 位（去掉 0/O/1/I 等易混字符），存在本地。
 * 绑定：在统计页底部可把另一台设备的同步码填进来，两台设备从此共用一份数据。
 *
 * 说明：这是「数据隔离」而不是「账号鉴权」——同步码相当于钥匙，
 * 知道码就能看到对应数据；对个人正念工具足够，真要防伪造需要接登录体系。
 */

const KEY = 'zn-sync-code'
const ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'

function randomCode() {
  let s = ''
  for (let i = 0; i < 8; i++) {
    s += ALPHABET.charAt(Math.floor(Math.random() * ALPHABET.length))
  }
  return s
}

/** 归一化：去空格/连字符、转大写；非 8 位合法字符返回 '' */
export function normalizeCode(v) {
  const s = String(v == null ? '' : v)
    .toUpperCase()
    .replace(/[^0-9A-Z]/g, '')
  return /^[0-9A-Z]{8}$/.test(s) ? s : ''
}

/** 当前设备的同步码；没有就生成并持久化 */
export function getSyncCode() {
  let raw = ''
  try {
    raw = uni.getStorageSync(KEY)
  } catch (e) {}
  const code = normalizeCode(raw)
  if (code) return code
  const next = randomCode()
  try {
    uni.setStorageSync(KEY, next)
  } catch (e) {}
  return next
}

/** 绑定同步码（归一化失败返回 ''，不写入） */
export function setSyncCode(v) {
  const code = normalizeCode(v)
  if (!code) return ''
  try {
    uni.setStorageSync(KEY, code)
  } catch (e) {}
  return code
}

/** 展示用：K7M2QX9P → K7M2-QX9P */
export function formatCode(code) {
  const c = normalizeCode(code)
  return c ? c.slice(0, 4) + '-' + c.slice(4) : ''
}
