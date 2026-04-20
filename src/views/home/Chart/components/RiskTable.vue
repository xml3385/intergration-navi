<script lang="ts" setup>
import { ScrollBoard } from '@kjgl77/datav-vue3'
import ChartWrapper from '../ChartWrapper.vue'

const config = {
  header: ['地点/检查时间', '风险等级', '状态'],
  data: [
    ['瓦斯抽放泵站<br/>2024-12-17', '较大风险', '合格'],
    ['塔里抽放泵站<br/>2024-12-17', '较大风险', '合格'],
    ['主运二部胶带巷<br/>2024-12-17', '较大风险', '合格'],
    ['主运一部胶带巷<br/>2024-12-17', '较大风险', '合格'],
  ],
  columnWidth: [180, 100, 80],
  align: ['left', 'left', 'left'],
  rowNum: 5,
  headerBGC: '#0f1325',
  oddRowBGC: '#0f1325',
  evenRowBGC: '#171c33',
  waitTime: 2000,
  headerHeight: 35,
  columnHeight: 35,
}
</script>

<template>
  <ChartWrapper title="近30天风险检查清单" chartName="risk-table">
    <ScrollBoard :config="config" />
  </ChartWrapper>
</template>

<style scoped>
:deep(.dv-scroll-board) {
  width: 100%;
  height: 100%;
}

:deep(.dv-scroll-board .header) {
  color: #ffffff;
  font-size: 14px;
}

:deep(.dv-scroll-board .rows .ceil) {
  color: #ffffff;
  font-size: 14px;
}

:deep(.dv-scroll-board .rows .ceil:nth-child(2)) {
  color: #ff6b00;  /* 风险等级显示为橙色 */
}

:deep(.dv-scroll-board .rows .ceil:nth-child(3)) {
  color: #67c23a;  /* 状态显示为绿色 */
}
</style>
