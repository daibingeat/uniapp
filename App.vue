<script>
import { syncPending, syncMoods, syncDirty, claimHistory } from './common/practice-log.js'

export default {
  onLaunch() {
    console.log('正念时钟启动')
    // 启动即补传上次断网期间积压的练习记录（云端按 rid 去重，重传无副作用）
    syncPending()
    // 已上云记录后来补打的自评分，单独补传
    syncMoods()
    // 本地改过或删过的记录，把改动补到云端（断网时留待下次）
    syncDirty()
    // 旧版无归属的记录按本机 rid 认领到当前同步码（幂等，每个码只跑一次）
    claimHistory()
  },
  onShow() {},
  onHide() {}
}
</script>

<style>
/* 全局样式 */
page {
  background: #f2ece0;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}
</style>