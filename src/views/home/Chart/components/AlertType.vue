<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import { useECharts } from '@/hooks/web/useECharts'
import ChartWrapper from '../ChartWrapper.vue'

const chartRef = ref<HTMLElement>()
const { setOptions } = useECharts(chartRef)

const options = ref({
  tooltip: {
    trigger: 'item',
    formatter: '{b}: {c}个 ({d}%)',
  },
  color: ['#00baff', '#3de7c9', '#ffc530'],
  legend: {
    orient: 'horizontal',
    bottom: '5%',
    textStyle: {
      color: '#fff',
    },
  },
  series: [
    {
      name: '报警类型',
      type: 'pie',
      radius: ['40%', '50%'], // 改用环形图，更现代的展示方式
      center: ['50%', '45%'],
      data: [
        { name: '视频报警', value: 200 },
        { name: '音频报警', value: 100 },
        { name: '图片报警', value: 50 },
      ],
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)',
        },
      },
      labelLine: {
        show: true,
        length: 15,
        length2: 25,
        smooth: true,
      },
      label: {
        show: true,
        position: 'outer',
        formatter: '{b}\n{c}个\n({d}%)',
        color: '#fff',
        fontSize: 12,
        lineHeight: 16,
      },
    },
  ],
})

// 初始化图表
onMounted(() => {
  if (chartRef.value) {
    setOptions(options.value)
  }
})
</script>

<template>
  <ChartWrapper chart-name="alert-type" title="报警类型分布">
    <div ref="chartRef" class="alert-type"></div>
  </ChartWrapper>
</template>

<style lang="less" scoped>
.alert-type {
  width: 300px;
  height: 250px;
}
</style>
