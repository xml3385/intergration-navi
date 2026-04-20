<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { panelHttp } from '@/utils/axios/index.ts'
import ChartWrapper from './ChartWrapper.vue'
import * as echarts from 'echarts'

const areaData = ref([])
const chartInstance = ref(null)
let interval: any = null

const getChartOption = (data: any) => {
  return {
    tooltip: {
      trigger: 'item',
    },
    backgroundColor: 'transparent',
    grid: {
      left: '2%',
      right: '2%',
      bottom: '8%',
      top: '15%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: data.map((item) => item.name),
      axisLine: {
        show: false, // 隐藏x轴线
      },
      axisTick: {
        show: false, // 隐藏刻度
      },
      axisLabel: {
        color: '#fff',
        fontSize: 12,
        margin: 12,
      },
    },
    yAxis: {
      type: 'value',
      max: 100,
      show: false, // 完全隐藏y轴
    },
    series: [
      {
        // 背景柱子
        type: 'bar',
        data: data.map(() => 100),
        barWidth: '50%',
        itemStyle: {
          color: '#ffffff22', // 灰色背景柱
        },
        silent: true, // 禁用交互
        z: 1, // 放到底层
      },
      {
        // 数据柱子
        type: 'bar',
        data: data.map((item) => ({
          value: item.percent,
          itemStyle: {
            color: '#4B96FF',
          },
          label: {
            show: true,
            position: 'top',
            formatter: (params) => {
              const currentItem = data[params.dataIndex]
              return `${currentItem.percent}%\n${currentItem.value}/${currentItem.max}吨`
            },
            color: '#fff',
            fontSize: 12,
            fontWeight: 'normal',
            padding: [0, 0, 5, 0],
          },
        })),
        barWidth: '50%',
        barGap: '-100%', // 让数据柱子和背景柱子重叠
        z: 2, // 放到上层
      },
    ],
  }
}

const initChart = () => {
  const chartDom = document.getElementById('cangweiChart')
  if (chartDom) {
    chartInstance.value = echarts.init(chartDom)
  }
}

const fetchData = async () => {
  try {
    const res = await panelHttp.get('xixuanapi/Dashboard/Action/Cockpit/CurrentStorage')
    areaData.value = res.data.res
    if (chartInstance.value) {
      chartInstance.value.setOption(getChartOption(areaData.value))
    }
  } catch (error) {
    console.error('获取数据失败:', error)
  }
}

onMounted(() => {
  fetchData()
  initChart()
  interval = setInterval(fetchData, 600000)

  window.addEventListener('resize', () => {
    chartInstance.value?.resize()
  })
})

onUnmounted(() => {
  clearInterval(interval) // 组件卸载时清除定时器
  window.removeEventListener('resize', () => {
    chartInstance.value?.resize()
  })
  chartInstance.value?.dispose()
})
</script>

<template>
  <ChartWrapper title="仓位趋势" chartName="cangwei">
    <div id="cangweiChart" style="width: 100%; height: 100%"></div>
  </ChartWrapper>
</template>

<style lang="less" scoped>
#cangweiChart {
  background-color: transparent;
}
</style>
