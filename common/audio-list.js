/**
 * 冥想音频清单
 *
 * remote：远程地址（云存储 / CDN / 对象存储），微信小程序正式包必须填这一项。
 *         填了 remote 就优先用远程地址，留空则回退到 local。
 * local ：本地回退路径，仅用于 App 端本地调试。
 *         需要把音频文件放到 uniapp/static/audio/ 下，文件名与下面一致。
 *         注意：4 条音频共约 74MB，放进 static 会让微信小程序包体超限、无法预览，
 *         所以出小程序包前请保持 local 为空，或把文件移出 static。
 *
 * 使用方式：把 4 条本地 m4a 上传到自己的存储（微信云开发文件存储可直接取 https 临时链接），
 * 把拿到的地址粘到对应 remote 字段即可，无需改页面代码。
 */
export const AUDIO_LIST = [
  {
    id: 'yoga-nidra-ocean',
    title: '20 分钟躺平冥想',
    sub: 'Yoga Nidra · 海洋版',
    duration: 1320,
    remote: '',
    local: '/static/audio/yoga-nidra-ocean.m4a',
  },
  {
    id: 'rest-focus-20',
    title: '20 分钟躺平冥想',
    sub: '速效休息 · 重启大脑',
    duration: 1264,
    remote: '',
    local: '/static/audio/rest-focus-20.m4a',
  },
  {
    id: 'focus-10-basic',
    title: '10 分钟专注训练',
    sub: '0 基础冥想',
    duration: 619,
    remote: '',
    local: '/static/audio/focus-10-basic.m4a',
  },
  {
    id: 'soothe-10',
    title: '10 分钟缓解负面情绪',
    sub: '顺毛冥想 · 肯定自我',
    duration: 821,
    remote: '',
    local: '/static/audio/soothe-10.m4a',
  },
]

/** 单曲实际播放地址：远程优先，其次本地回退 */
export function resolveSrc(track) {
  if (!track) return ''
  return track.remote || track.local || ''
}