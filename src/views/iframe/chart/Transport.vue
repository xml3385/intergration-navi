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
const getChartOption = (res) => {
  // 从响应中解构出需要的数据
  const { coalList, dateList, data } = res

  return {
    tooltip: {
      trigger: 'item',
    },
    legend: {
      data: coalList,
      textStyle: {
        color: '#fff',
      },
      top: 0,
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: dateList,
      axisLabel: {
        color: '#fff',
      },
    },
    yAxis: {
      type: 'value',
      name: '(t)',
      nameTextStyle: {
        color: '#fff',
      },
      axisLabel: {
        color: '#fff',
      },
    },
    series: coalList.map((coal, index) => ({
      name: coal,
      type: 'bar',
      stack: 'total',
      emphasis: { focus: 'series' },
      data: data[index].data,
    })),
    color: ['#5470c6', '#91cc75', '#fac858', '#ee6666', '#73c0de', '#3ba272'],
  }
}

// 初始化图表
const initChart = () => {
  const chartDom = document.getElementById('transportChart')
  if (chartDom) {
    chartInstance.value = echarts.init(chartDom)
  }
}

// 获取数据的函数
const fetchData = async () => {
  try {
    const res = await panelHttp.get('xixuanapi/Dashboard/Action/Cockpit/Trans30Day')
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
  interval = setInterval(fetchData, 600000) // 每10分钟更新一次数据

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
  <ChartWrapper title="外运趋势" chartName="transport">
    <div id="transportChart" style="width: 100%; height: 100%"></div>
  </ChartWrapper>
</template>

<style lang="less" scoped>
#transportChart {
  background-color: transparent;
}
</style>
