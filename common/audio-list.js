/**
 * 冥想音频清单
 *
 * remote：远程地址（uniCloud 云存储 / CDN），已接入 env-00jy773knhb9 的
 *         Music_Ku/ZhengNian_Music 目录（四首均已转 mp3，audio/mp3 可直链播放）。
 * local ：可选本地回退路径，仅 App 端离线调试用；填空表示不使用。
 *         若需离线播放，把音频放到 uniapp/static/audio/ 并在此填路径；
 *         注意 4 条音频共约 74MB，进 static 会让微信小程序包体超限、无法预览。
 *
 * duration 为实测时长（秒），播放器会再用音频元数据校正。
 */
export const AUDIO_LIST = [
  {
    id: 'yoga-nidra-ocean',
    title: '20 分钟躺平冥想',
    sub: 'Yoga Nidra · 海洋版',
    duration: 1320,
    remote:
      'https://env-00jy773knhb9.normal.cloudstatic.cn/Music_Ku/ZhengNian_Music/YogaNidra%E6%B5%B7%E6%B4%8B%E7%89%88.mp3',
    local: '',
  },
  {
    id: 'rest-focus-20',
    title: '20 分钟躺平冥想',
    sub: '速效休息 · 重启大脑',
    duration: 1265,
    remote:
      'https://env-00jy773knhb9.normal.cloudstatic.cn/Music_Ku/ZhengNian_Music/%E9%87%8D%E5%90%AF%E5%A4%A7%E8%84%91%E6%8F%90%E9%AB%98%E4%B8%93%E6%B3%A8%E5%8A%9B.mp3',
    local: '',
  },
  {
    id: 'focus-10-basic',
    title: '10 分钟专注训练',
    sub: '0 基础冥想',
    duration: 619,
    remote:
      'https://env-00jy773knhb9.normal.cloudstatic.cn/Music_Ku/ZhengNian_Music/10%E5%88%86%E9%92%9F%E4%B8%93%E6%B3%A8%E8%AE%AD%E7%BB%83-0%E5%9F%BA%E7%A1%80%E5%86%A5%E6%83%B3.mp3',
    local: '',
  },
  {
    id: 'soothe-10',
    title: '10 分钟缓解负面情绪',
    sub: '顺毛冥想 · 肯定自我',
    duration: 821,
    remote:
      'https://env-00jy773knhb9.normal.cloudstatic.cn/Music_Ku/ZhengNian_Music/10%E5%88%86%E9%92%9F%E7%BC%93%E8%A7%A3%E8%B4%9F%E9%9D%A2%E6%83%85%E7%BB%AA-%E9%A1%BA%E6%AF%9B%E5%86%A5%E6%83%B3.mp3',
    local: '',
  },
]

/** 单曲实际播放地址：远程优先，其次本地回退 */
export function resolveSrc(track) {
  if (!track) return ''
  return track.remote || track.local || ''
}