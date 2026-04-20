<script lang="ts" setup>
import { onMounted, Ref, ref, computed } from 'vue'
import ChartWrapper from '../ChartWrapper.vue'
import { useECharts } from '@/hooks/web/useECharts'

const chartRef = ref<HTMLElement>()
const { setOptions } = useECharts(chartRef as Ref<HTMLDivElement>)

const data = [
  { value: 30, name: '62联变电所' },
  { value: 34, name: '2#变电所' },
  { value: 6, name: '主排水泵房' },
  { value: 30, name: '81203顺槽' },
]

const total = computed(() => data.reduce((sum, item) => sum + item.value, 0))

const option = {
  tooltip: {
    trigger: 'item',
  },
  legend: {
    top: 'middle',
    right: '5%',
    orient: 'vertical',
    textStyle: {
      color: '#fff',
      fontSize: 12,
    },
    itemWidth: 10,
    itemHeight: 10,
  },
  series: [
    {
      name: '报警区域分布',
      type: 'pie',
      radius: ['55%', '65%'],
      center: ['30%', '50%'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderColor: 'transparent',
        borderWidth: 1,
      },
      label: {
        show: false,
        position: 'center',
      },
      emphasis: {
        label: {
          show: true,
          fontSize: 14,
          fontWeight: 'bold',
        },
        scale: false,
        scaleSize: 0,
      },
      labelLine: {
        show: false,
      },
      data,
    },
    {
      type: 'pie',
      radius: ['0', '45%'],
      center: ['30%', '50%'],
      label: {
        show: true,
        position: 'center',
        formatter: `{total|${total.value}}`,
        rich: {
          total: {
            fontSize: 20,
            fontWeight: 'bold',
            color: '#fff',
            padding: [0, 0, 5, 0],
          },
          name: {
            fontSize: 12,
            color: '#909399',
          },
        },
      },
      labelLine: {
        show: false,
      },
      data: [{ value: 1 }],
      itemStyle: {
        color: 'transparent',
      },
    },
  ],
}

onMounted(() => {
  setOptions(option)
})
</script>

<template>
  <ChartWrapper title="近7天原煤准备系统报警区域分布" chartName="alert-area">
    <div ref="chartRef" class="echarts"></div>
  </ChartWrapper>
</template>

<style lang="less" scoped>
.echarts {
  width: 300px;
  height: 160px;
}
</style>
