<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { panelHttp } from '@/utils/axios/index.ts'
import ChartWrapper from './ChartWrapper.vue'
import * as echarts from 'echarts'

// 数据响应式变量
const areaData = ref([])
const chartInstance = ref(null)
let timer: NodeJS.Timer | null = null

// 初始化图表
const initChart = () => {
  const chartDom = document.getElementById('systemRunChart')
  if (chartDom) {
    chartInstance.value = echarts.init(chartDom)
  }
}

// 图表配置
const getChartOption = (data) => {
  return {
    tooltip: {
      trigger: 'axis'
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true,
    },
    xAxis: {
      type: 'time',
      axisLabel: {
        formatter: function (value) {
          return new Date(value).toLocaleTimeString('zh-CN', {
            hour: '2-digit',
            minute: '2-digit',
          })
        },
        interval: 'auto',
        rotate: 45,
      },
      boundaryGap: false,
      axisTick: {
        alignWithLabel: true,
      },
    },
    yAxis: {
      type: 'value',
      name: '开',
      axisLabel: {
        formatter: '{value}',
      },
    },
    series: [
      {
        name: '系统运行记录',
        type: 'line',
        data: data.map((item) => {
          // 确保时间戳是正确的格式
          return [new Date(item.timestamp).getTime(), item.value]
        }),
        step: 'start',
        showSymbol: false,
        sampling: 'lttb',
        lineStyle: {
          width: 2,
          color: '#409EFF',
        },
        areaStyle: {
          opacity: 0.1,
        },
      },
    ],
  }
}

const fetchEchartsData = async () => {
  try {
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)
    const formatDate = (date) => {
      return date.toISOString().split('T')[0]
    }
    const starttime = formatDate(yesterday)
    const endtime = formatDate(today)

    const res = await panelHttp.get(
      `xixuanapiDashboard/Action/AITrend/SysRunLog?starttime=${starttime}&endtime=${endtime}&keyword=%E5%8E%9F%E7%85%A4`,
    )
    areaData.value = res.data.res?.[0]?.data.data
    console.log('获取图表数据:', areaData.value)
    chartInstance.value.setOption(getChartOption(areaData.value))
  } catch (error) {
    console.error('获取图表数据失败:', error)
  }
}

onMounted(() => {
  initChart()
  fetchEchartsData()

  timer = setInterval(() => {
    fetchEchartsData()
  }, 600000) // 每10分钟更新一次
})

onUnmounted(() => {
  clearInterval(timer)
})
</script>

<template>
  <ChartWrapper title="系统运行" chartName="systemRun">
    <div id="systemRunChart" style="width: 100%; height: 100%"></div>
  </ChartWrapper>
</template>

<style lang="less" scoped>
.density-indicators {
  display: flex;
  justify-content: center;
  gap: 12px;
  padding: 6px;
  margin-bottom: 8px;
}

.indicator-item {
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;

  span {
    color: #fff;
    font-size: 12px;
  }

  .value {
    color: #40b6ff;
  }
}
</style>
