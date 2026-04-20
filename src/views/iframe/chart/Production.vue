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
  return {
    tooltip: {
      trigger: 'item'
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '8%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: data.map((item) => item.date),
      axisLabel: {
        color: '#fff',
        interval: 2,
        rotate: 45,
        fontSize: 12,
      },
      axisTick: {
        alignWithLabel: true,
      },
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        color: '#fff',
        formatter: (value) => {
          return value.toLocaleString()
        },
      },
      splitLine: {
        lineStyle: {
          color: 'rgba(255,255,255,0.1)',
        },
      },
    },
    series: [
      {
        data: data.map((item) => item.value),
        type: 'bar',
        itemStyle: {
          color: '#1890ff',
          borderRadius: [4, 4, 0, 0],
        },
        barWidth: '60%',
        emphasis: {
          itemStyle: {
            color: '#40a9ff',
          },
        },
      },
    ],
  }
}

// 初始化图表
const initChart = () => {
  const chartDom = document.getElementById('productionChart')
  if (chartDom) {
    chartInstance.value = echarts.init(chartDom)
  }
}

// 获取数据的函数
const fetchData = async () => {
  try {
    const res = await panelHttp.get('xixuanapi/Dashboard/Action/Cockpit/Production30Day?s=1')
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
  <ChartWrapper title="入选趋势" chartName="production">
    <div id="productionChart" style="width: 100%; height: 100%"></div>
  </ChartWrapper>
</template>

<style lang="less" scoped>
#productionChart {
  background-color: transparent;
}
</style>
