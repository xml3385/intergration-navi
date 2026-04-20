<template>
  <div class="chart-container">
    <div ref="chartRef" class="chart"></div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import * as echarts from 'echarts'
import type { EChartsOption } from 'echarts'

export interface HistoryDataPoint {
  timestamp: number
  value: number
  valueType?: string
}

export interface ObjectValue {
  dataTag: string
  history: HistoryDataPoint[]
  valueType?: string
}

interface Props {
  data?: ObjectValue[]
}

const props = withDefaults(defineProps<Props>(), {
  data: () => []
})

const chartRef = ref<HTMLDivElement>()
let chartInstance: echarts.ECharts | null = null
let resizeObserver: ResizeObserver | null = null

// 将纳秒时间戳转换为毫秒
const convertTimestamp = (nanoseconds: number): number => {
  // 如果时间戳是纳秒级（大于 1e15），则除以 1e6 转换为毫秒
  if (nanoseconds > 1e15) {
    return nanoseconds / 1e6
  }
  // 如果已经是毫秒级，直接返回
  return nanoseconds
}

// 将 dataTag 转换为中文标签
const getDisplayName = (dataTag: string): string => {
  const tagMap: Record<string, string> = {
    'history': '历史数据',
    'forecast': '未来趋势'
  }
  return tagMap[dataTag] || dataTag
}

// 处理数据，将多个 objectValue 的数据合并为多条折线
const processData = (objectValues: ObjectValue[]): EChartsOption => {
  if (!objectValues || objectValues.length === 0) {
    return {
      series: []
    }
  }

  // 提取所有时间点（用于 x 轴）
  const allTimestamps = new Set<number>()
  objectValues.forEach(obj => {
    if (obj.history && Array.isArray(obj.history)) {
      obj.history.forEach(point => {
        if (point.timestamp) {
          allTimestamps.add(convertTimestamp(point.timestamp))
        }
      })
    }
  })

  // 转换为数组并排序
  const sortedTimestamps = Array.from(allTimestamps).sort((a, b) => a - b)

  // 收集所有数据点的值，用于计算 Y 轴范围
  const allValues: number[] = []
  
  // 为每个 objectValue 创建一条折线
  const series = objectValues.map((obj, index) => {
    const dataPoints: [number, number][] = []
    
    if (obj.history && Array.isArray(obj.history)) {
      obj.history.forEach(point => {
        if (point.timestamp && point.value !== undefined) {
          dataPoints.push([
            convertTimestamp(point.timestamp),
            point.value
          ])
          allValues.push(point.value)
        }
      })
    }

    // 按时间排序
    dataPoints.sort((a, b) => a[0] - b[0])

    const displayName = obj.dataTag ? getDisplayName(obj.dataTag) : `数据${index + 1}`
    
    return {
      name: displayName,
      type: 'line',
      data: dataPoints,
      smooth: true,
      symbol: 'circle',
      symbolSize: 6,
      showSymbol: false,
      lineStyle: {
        width: 3,
        color: getSeriesColor(index)
      },
      itemStyle: {
        color: getSeriesColor(index)
      },
      areaStyle: {
        opacity: 0.1,
        color: getSeriesColor(index)
      }
    }
  })
  
  // 计算 Y 轴的动态范围
  let yAxisMin: number | undefined = undefined
  let yAxisMax: number | undefined = undefined
  
  if (allValues.length > 0) {
    const minValue = Math.min(...allValues)
    const maxValue = Math.max(...allValues)
    const range = maxValue - minValue
    
    // 如果数据范围很小（接近 0），使用固定的小范围
    if (range < 0.01) {
      const center = (minValue + maxValue) / 2
      yAxisMin = center - 1
      yAxisMax = center + 1
    } else {
      // 添加 50% 的上下边距，让数据变化更平缓
      const padding = range * 1.5
      yAxisMin = minValue - padding
      yAxisMax = maxValue + padding
    }
  }

  return {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      borderColor: '#666666',
      textStyle: {
        color: '#ffffff',
        fontSize: 24
      },
      axisPointer: {
        type: 'cross',
        lineStyle: {
          color: '#666666'
        }
      },
      formatter: (params: any) => {
        if (!params || params.length === 0) return ''
        const time = new Date(params[0].axisValue).toLocaleString('zh-CN')
        let result = `${time}<br/>`
        params.forEach((param: any) => {
          result += `${param.seriesName}: ${param.value[1].toFixed(3)}<br/>`
        })
        return result
      }
    },
    legend: {
      data: objectValues.map((obj, index) => obj.dataTag ? getDisplayName(obj.dataTag) : `数据${index + 1}`),
      textStyle: {
        color: '#ffffff',
        fontSize: 24
      },
      top: 10
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '15%',
      containLabel: true
    },
    xAxis: {
      type: 'time',
      boundaryGap: false,
      axisLabel: {
        color: '#cccccc',
        fontSize: 24,
        formatter: (value: number) => {
          return new Date(value).toLocaleTimeString('zh-CN', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
          })
        }
      },
      axisLine: {
        lineStyle: {
          color: '#666666'
        }
      },
      axisTick: {
        lineStyle: {
          color: '#666666'
        }
      },
      splitLine: {
        show: false
      }
    },
    yAxis: {
      type: 'value',
      name: '数值',
      min: yAxisMin,
      max: yAxisMax,
      nameTextStyle: {
        color: '#cccccc',
        fontSize: 24
      },
      axisLabel: {
        color: '#cccccc',
        fontSize: 24,
        formatter: (value: number) => {
          return value.toFixed(2)
        }
      },
      axisLine: {
        lineStyle: {
          color: '#666666'
        }
      },
      axisTick: {
        lineStyle: {
          color: '#666666'
        }
      },
      splitLine: {
        lineStyle: {
          color: '#404040',
          type: 'solid'
        }
      }
    },
    series: series as any
  }
}

// 获取系列颜色
const getSeriesColor = (index: number): string => {
  const colors = [
    '#5470c6',
    '#91cc75',
    '#fac858',
    '#ee6666',
    '#73c0de',
    '#3ba272',
    '#fc8452',
    '#9a60b4',
    '#ea7ccc'
  ]
  return colors[index % colors.length]
}

// 初始化图表
const initChart = () => {
  if (!chartRef.value) return

  chartInstance = echarts.init(chartRef.value, 'dark')
  updateChart()
}

// 更新图表
const updateChart = () => {
  if (!chartInstance || !props.data) return

  const option = processData(props.data)
  chartInstance.setOption(option, true)
}

// 调整图表大小
const resizeChart = () => {
  if (chartInstance) {
    nextTick(() => {
      chartInstance!.resize()
    })
  }
}

// 设置 ResizeObserver
const setupResizeObserver = () => {
  if (chartRef.value && window.ResizeObserver) {
    resizeObserver = new ResizeObserver(() => {
      resizeChart()
    })
    resizeObserver.observe(chartRef.value)
  }
}

// 监听数据变化
watch(() => props.data, () => {
  updateChart()
}, { deep: true })

onMounted(() => {
  initChart()
  setupResizeObserver()
  window.addEventListener('resize', resizeChart)
})

onUnmounted(() => {
  if (chartInstance) {
    chartInstance.dispose()
    chartInstance = null
  }
  if (resizeObserver) {
    resizeObserver.disconnect()
    resizeObserver = null
  }
  window.removeEventListener('resize', resizeChart)
})

// 暴露 resize 方法供父组件调用
defineExpose({
  resizeChart
})
</script>

<style scoped>
.chart-container {
  width: 100%;
  height: 100%;
  background-color: rgba(42, 42, 42, 0.6);
  border-radius: 8px;
  padding: 10px;
  box-sizing: border-box;
}

.chart {
  width: 100%;
  height: 100%;
  min-height: 300px;
}
</style>
