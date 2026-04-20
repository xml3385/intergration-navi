<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { panelHttp } from '@/utils/axios/index.ts'
import ChartWrapper from './ChartWrapper.vue'
import * as echarts from 'echarts'

// 数据响应式变量
const chartInstance = ref(null)
const monthValue = ref(0)
const dayValue = ref(0)
const yearValue = ref(0)
let interval: any = null

// 图表配置
const getChartOption = (data) => {
  // 定义通用配置
  const commonConfig = {
    type: 'gauge',
    min: 0,
    max: 100,
    progress: {
      show: false,
    },
    pointer: {
      show: true,
      width: 3,
      itemStyle: {
        color: '#58D9F9',
      },
    },
    axisLine: {
      lineStyle: {
        width: 8,
        color: [
          [0.6, '#FF4B55'],
          [0.85, '#6B9DFF'],
          [1, '#39CD7B'],
        ],
      },
    },
    axisTick: {
      distance: -8,
      splitNumber: 5,
      length: 4,
      lineStyle: {
        width: 1,
        color: '#999',
      },
    },
    splitLine: {
      distance: -8,
      length: 8,
      lineStyle: {
        width: 2,
        color: '#999',
      },
    },
    axisLabel: {
      distance: 14,
      color: '#999',
      fontSize: 12,
    },
  }

  // 左侧仪表盘配置 - 45度旋转
  const leftGaugeConfig = {
    ...commonConfig,
    startAngle: 225,
    endAngle: 45,
    radius: '65%', // 从55%增加到65%
    pointer: {
      ...commonConfig.pointer,
      length: '50%',
    },
    title: {
      show: true,
      fontSize: 16, // 从14增加到16
      offsetCenter: [0, '60%'],
      color: '#fff',
    },
    detail: {
      fontSize: 26, // 从22增加到26
      offsetCenter: [0, '15%'],
      valueAnimation: true,
      color: '#fff',
      formatter: '{value}%',
    },
  }

  // 右侧仪表盘配置 - 45度旋转
  const rightGaugeConfig = {
    ...commonConfig,
    startAngle: 135,
    endAngle: -45,
    radius: '65%', // 从55%增加到65%
    pointer: {
      ...commonConfig.pointer,
      length: '50%',
    },
    title: {
      show: true,
      fontSize: 16, // 从14增加到16
      offsetCenter: [0, '60%'],
      color: '#fff',
    },
    detail: {
      fontSize: 26, // 从22增加到26
      offsetCenter: [0, '15%'],
      valueAnimation: true,
      color: '#fff',
      formatter: '{value}%',
    },
  }

  // 中间仪表盘配置 - 四分之三圆
  const largeGaugeConfig = {
    ...commonConfig,
    startAngle: 210,
    endAngle: -30,
    radius: '95%', // 从85%增加到95%
    pointer: {
      ...commonConfig.pointer,
      length: '60%',
    },
    title: {
      show: true,
      fontSize: 18, // 从16增加到18
      offsetCenter: [0, '65%'],
      color: '#fff',
    },
    detail: {
      fontSize: 36, // 从30增加到36
      offsetCenter: [0, '20%'],
      valueAnimation: true,
      color: '#fff',
      formatter: '{value}%',
    },
  }

  return {
    series: [
      {
        ...leftGaugeConfig,
        center: ['22%', '50%'],
        data: [
          {
            value: monthValue.value,
            name: '近1月',
          },
        ],
      },
      {
        ...largeGaugeConfig,
        center: ['50%', '50%'],
        data: [
          {
            value: dayValue.value,
            name: '近1天',
          },
        ],
      },
      {
        ...rightGaugeConfig,
        center: ['78%', '50%'],
        data: [
          {
            value: yearValue.value,
            name: '近1年',
          },
        ],
      },
    ],
  }
}

// 初始化图表
const initChart = () => {
  const chartDom = document.getElementById('efficient')
  if (chartDom) {
    chartInstance.value = echarts.init(chartDom)
  }
}

// 获取数据的函数
const fetchData = async () => {
  try {
    const res = await panelHttp.get('xixuanapi/DD/Action/Data/GetOEE')
    dayValue.value = res.data.res[0] || 0 // 近1天 - 96.22
    monthValue.value = res.data.res[1] || 0 // 近1月 - 87.1
    yearValue.value = res.data.res[2] || 0 // 近1年 - 90.63
    // 更新图表
    chartInstance.value?.setOption(getChartOption())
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
  <ChartWrapper title="综合效率" chartName="effieient">
    <div id="efficient" style="width: 100%; height: 100%"></div>
  </ChartWrapper>
</template>

<style lang="less" scoped>
#huifenChart {
  background-color: transparent;
}
</style>
