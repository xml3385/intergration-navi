<script lang="ts" setup>
import { onMounted, Ref, ref } from 'vue'
import ChartWrapper from '../ChartWrapper.vue'
import { useECharts } from '@/hooks/web/useECharts'

const chartRef = ref<HTMLElement>()
const { setOptions } = useECharts(chartRef as Ref<HTMLDivElement>)

const option = {}

onMounted(() => {
  setOptions(option)
})
</script>

<template>
  <ChartWrapper title="矿井区域安全风险管控统计" chartName="risk-data">
    <div ref="chartRef" class="echarts"></div>
  </ChartWrapper>
</template>

<style lang="less" scoped>
.echarts {
  width: 300px;
  height: 160px;
}
</style>
