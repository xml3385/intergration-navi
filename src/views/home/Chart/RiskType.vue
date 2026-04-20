<script lang="ts" setup>
import { onMounted, Ref, ref, onUnmounted, inject } from 'vue'
import { useECharts } from '@/hooks/web/useECharts'
import { panelHttp } from '@/utils/axios/index.ts'
import type { EChartsOption } from 'echarts'

interface RiskTypeData {
  value: number
  maxvalue: number
  indicator_name: string
}

const is16_9 = inject('is16_9', false)

const chartRef = ref<HTMLElement>()
const { setOptions } = useECharts(chartRef as Ref<HTMLDivElement>)

// 数据映射表
const nameMapping: Record<string, string> = {
  '机': '设备',
  '环': '环境',
  '管': '管理',
  '人': '人员'
}

const getOption = (data: RiskTypeData[]): EChartsOption => {
  // 按照指定顺序重排数据
  const orderedData = [
    data.find(item => item.indicator_name === '人') || { value: 0, maxvalue: 0, indicator_name: '人' },
    data.find(item => item.indicator_name === '环') || { value: 0, maxvalue: 0, indicator_name: '环' },
    data.find(item => item.indicator_name === '机') || { value: 0, maxvalue: 0, indicator_name: '机' },
    data.find(item => item.indicator_name === '管') || { value: 0, maxvalue: 0, indicator_name: '管' },
  ]

  // 处理指标数据
  const indicators = orderedData.map(item => ({
    name: nameMapping[item.indicator_name] || item.indicator_name,
    max: item.maxvalue
  }))

  // 处理值数据
  const values = orderedData.map(item => item.value)

  return {
    tooltip: {
      show: true,
      trigger: 'item',
      formatter: (params: any) => {
        let html = '<div style="font-size: 14px; font-weight: bold; margin-bottom: 8px;">风险类别统计</div>'
        orderedData.forEach(item => {
          const name = nameMapping[item.indicator_name]
          const color = item.indicator_name === params.name ? '#FF2D2D' : '#fff'
          const weight = item.indicator_name === params.name ? 'bold' : 'normal'
          html += `
            <div style="
              display: flex;
              justify-content: space-between;
              margin: 5px 0;
              color: ${color};
              font-weight: ${weight};
            ">
              <span style="margin-right: 15px;">${name}:</span>
              <span>${item.value}个</span>
            </div>`
        })
        return html
      },
      backgroundColor: 'rgba(13, 42, 66, 1)',
      borderColor: '#fff',
      borderWidth: 1,
      padding: [10, 15],
      textStyle: {
        color: '#fff',
        fontSize: '12px'
      },
      extraCssText: 'box-shadow: 0 0 10px rgba(0,0,0,0.3);'
    },
    radar: {
      center: ['50%', '50%'],
      radius: '50%',
      indicator: indicators,
      startAngle: 90,
      shape: 'polygon',
      axisName: {
        formatter: '{value}',
        color: '#fff',
        rich: {
          value: {
            color: '#fff',
            padding: [2, 2]
          }
        },
        fontSize: is16_9? 8: 12
      },
      splitArea: {
        show: true,
        areaStyle: {
          color: ['rgba(0,0,0,0)', 'rgba(0,0,0,0.1)'],
        }
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.3)'
        }
      },
      splitLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.2)',
          type: 'dashed'
        }
      }
    },
    series: [
      {
        type: 'radar',
        tooltip: {
          show: true
        },
        data: [
          {
            value: values,
            name: '风险类别',
            itemStyle: {
              color: '#4FD69C'
            },
            areaStyle: {
              color: {
                type: 'radial',
                x: 0.5,
                y: 0.5,
                r: 0.5,
                colorStops: [
                  { offset: 0, color: 'rgba(79, 214, 156, 0.8)' },
                  { offset: 1, color: 'rgba(79, 214, 156, 0.1)' }
                ],
                global: false
              }
            },
            lineStyle: {
              color: '#4FD69C',
              width: 2
            },
            symbol: 'circle',
            symbolSize: 8
          }
        ]
      }
    ]
  }
}

// 获取数据的函数
const fetchData = async () => {
  try {
    // Mock数据
    const mockData = [
      { value: 8, maxvalue: 15, indicator_name: '人' },
      { value: 3, maxvalue: 12, indicator_name: '环' },
      { value: 10, maxvalue: 20, indicator_name: '机' },
      { value: 4, maxvalue: 10, indicator_name: '管' }
    ]
    
    const option = getOption(mockData)
    setOptions(option)
  } catch (error) {
    console.error('获取数据失败:', error)
  }
}

// 设置定时器
let timer: NodeJS.Timeout | null = null

const startTimer = () => {
  fetchData() // 立即执行一次
  timer = setInterval(fetchData, 6 * 60 * 60 * 1000) // 每6小时执行一次
}

onMounted(() => {
  startTimer()
})

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
})
</script>

<template>
    <div ref="chartRef" class="echarts"></div>
</template>

<style lang="less" scoped>
.echarts {
  width: 100%;
  height: 100%;
}
</style>
