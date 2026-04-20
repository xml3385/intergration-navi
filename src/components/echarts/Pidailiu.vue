<template>
  <div class="chart-container">
    <div ref="chartRef" class="chart"></div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted, onUnmounted, nextTick } from 'vue'
import * as echarts from 'echarts'
import { fourth_columns } from './data'

export default defineComponent({
  name: 'Pidailiu',
  setup() {
    const chartRef = ref<HTMLDivElement>()
    let chartInstance: echarts.ECharts | null = null
    let resizeObserver: ResizeObserver | null = null
    let dataTimer: NodeJS.Timeout | null = null
    let currentStartIndex = 0
    const dataLength = fourth_columns.length
    const sliceSize = 101

    // 获取当前数据切片（循环读取，到末尾后自动从头开始）
    const getCurrentDataSlice = (): number[] => {
      const data: number[] = []
      if (dataLength === 0) return data // 数据为空时返回空数组
      for (let i = 0; i < sliceSize; i++) {
        const index = (currentStartIndex + i) % dataLength // 模运算实现循环
        data.push(parseFloat(fourth_columns[index]))
      }
      return data.reverse()
    }

    // 更新数据
    const updateChartData = () => {
      if (chartInstance) {
        const newData = getCurrentDataSlice()
        const dataSum = newData.reduce((sum, val) => sum + val, 0).toFixed(2)
        chartInstance.setOption({
          title: {
            text: `总载荷: ${dataSum}t`
          },
          series: [{
            data: newData
          }]
        })
      }
    }

    // 启动数据更新定时器
    const startDataTimer = () => {
      dataTimer = setInterval(() => {
        // 如果剩余数据不足sliceSize个，重置为0；否则继续前进
        if (currentStartIndex + sliceSize >= dataLength) {
          currentStartIndex = 0
        } else {
          currentStartIndex = (currentStartIndex + 1) % dataLength
        }
        updateChartData()
      }, 3000)
    }

    // 停止数据更新定时器
    const stopDataTimer = () => {
      if (dataTimer) {
        clearInterval(dataTimer)
        dataTimer = null
      }
    }

    const initChart = () => {
      if (!chartRef.value) return

      chartInstance = echarts.init(chartRef.value)
      
      // 计算当前数据的总和
      const currentData = getCurrentDataSlice()
      const dataSum = currentData.reduce((sum, val) => sum + val, 0).toFixed(2)
      
      const option = {
        backgroundColor: 'rgba(42, 42, 42, 0.6)',
        title: {
          text: `总载荷: ${dataSum}t`,
          left: 'center',
          top: 10,
          textStyle: {
            color: '#ffffff',
            fontSize: 16,
            fontWeight: 'bold' as const
          }
        },
        grid: {
          left: '1%',
          right: '1%',
          top: '15%',
          bottom: '1%',
          containLabel: true
        },
        xAxis: {
          type: 'category' as const,
          name: '载荷',
          nameTextStyle: {
            color: '#cccccc',
            fontSize: 12
          },
          data: Array.from({ length: 101 }, (_, i) => i * 12),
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
          axisLabel: {
            color: '#cccccc',
            fontSize: 12,
            formatter: (value: string) => `${value}m`
          }
        },
        yAxis: {
          type: 'value' as const,
          name: '载荷',
          nameTextStyle: {
            color: '#cccccc',
            fontSize: 12
          },
          min: 0,
          max: 0.04,
          interval: 0.01,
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
          axisLabel: {
            color: '#cccccc',
            fontSize: 12,
            formatter: (value: number) => `${value}t`
          },
          splitLine: {
            lineStyle: {
              color: '#404040',
              type: 'solid' as const
            }
          }
        },
        series: [
          {
            name: '流量',
            type: 'line',
            data: getCurrentDataSlice(),
            smooth: true,
            symbol: 'circle',
            symbolSize: 6,
            lineStyle: {
              color: 'rgba(74, 144, 226, 0.6)',
              width: 2
            },
            itemStyle: {
              color: 'rgba(74, 144, 226, 0.6)'
            }
          }
        ],
        tooltip: {
          trigger: 'axis' as const,
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          borderColor: '#666666',
          textStyle: {
            color: '#ffffff'
          },
          axisPointer: {
            lineStyle: {
              color: '#666666'
            }
          },
          formatter: (params: any) => {
            const param = params[0]
            return `${param.name}m<br/>${param.seriesName}: ${param.value}t`
          }
        }
      }

      chartInstance.setOption(option)
    }

    const resizeChart = () => {
      if (chartInstance) {
        nextTick(() => {
          chartInstance!.resize()
        })
      }
    }

    const setupResizeObserver = () => {
      if (chartRef.value && window.ResizeObserver) {
        resizeObserver = new ResizeObserver(() => {
          resizeChart()
        })
        resizeObserver.observe(chartRef.value)
      }
    }

    onMounted(() => {
      initChart()
      setupResizeObserver()
      window.addEventListener('resize', resizeChart)
      startDataTimer()
    })

    onUnmounted(() => {
      stopDataTimer()
      if (chartInstance) {
        chartInstance.dispose()
      }
      if (resizeObserver) {
        resizeObserver.disconnect()
      }
      window.removeEventListener('resize', resizeChart)
    })

    return {
      chartRef,
      resizeChart
    }
  }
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
