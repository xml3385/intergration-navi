<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { panelHttp } from '@/utils/axios/index.ts'
import ChartWrapper from './ChartWrapper.vue'
import * as echarts from 'echarts'

// 数据响应式变量
const areaData = ref([])
const chartInstance = ref(null)
let interval: any = null

// 图表配置
const getChartOption = (data) => {
  // 获取所有日期并去重排序
  const allDates = [...new Set(data.flatMap((item) => item.monthData.map((d) => d.date)))].sort(
    (a, b) => {
      const [aMonth, aDay] = a.split('-').map(Number)
      const [bMonth, bDay] = b.split('-').map(Number)
      return aMonth * 100 + aDay - (bMonth * 100 + bDay)
    },
  )

  // 处理每个采样点的数据
  const series = data.map((item) => ({
    name: item.sampPoint,
    type: 'line',
    symbol: 'circle',
    symbolSize: 8,
    data: allDates.map((date) => {
      const point = item.monthData.find((d) => d.date === date)
      return point ? point.average : null
    }),
  }))

  return {
    tooltip: {
      trigger: 'item',
      axisPointer: {
        type: 'line',
      },
    },
    legend: {
      data: data.map((item) => item.sampPoint),
      top: 10,
      textStyle: {
        color: '#fff',
      },
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: allDates,
      axisLabel: {
        color: '#fff',
      },
      axisLine: {
        lineStyle: {
          color: '#fff',
        },
      },
    },
    yAxis: {
      type: 'value',
      name: '(%)',
      nameTextStyle: {
        color: '#fff',
      },
      axisLabel: {
        color: '#fff',
      },
      axisLine: {
        lineStyle: {
          color: '#fff',
        },
      },
      splitLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
      },
    },
    series: series.map((item, index) => ({
      ...item,
      itemStyle: {
        color: ['#4B7BEC', '#45D09E', '#FFBE0B', '#FF4757', '#2ED573', '#A367DC'][index],
      },
    })),
  }
}

// 初始化图表
const initChart = () => {
  const chartDom = document.getElementById('huifenChart')
  if (chartDom) {
    chartInstance.value = echarts.init(chartDom)
  }
}

// 获取数据的函数
const fetchData = async () => {
  try {
    const res = await panelHttp.get(
      'xixuanapi/HY/Action/TrainCoalTest/ChartSampPointData30Day?days=30&indexName=%E7%81%B0%E5%88%86',
    )
    areaData.value = res.data.res
    if (chartInstance.value) {
      chartInstance.value.setOption(getChartOption(areaData.value))
    }
  } catch (error) {
    console.error('获取数据失败:', error)
  }
}

// 组件挂载时获取数据
onMounted(() => {
  fetchData()
  initChart()
  interval = setInterval(fetchData, 600000) // 每分钟更新一次数据

  // 监听窗口大小变化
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
  <ChartWrapper title="灰分趋势" chartName="huifen">
    <div id="huifenChart" style="width: 100%; height: 100%"></div>
  </ChartWrapper>
</template>

<style lang="less" scoped>
#huifenChart {
  background-color: transparent;
}
</style>
