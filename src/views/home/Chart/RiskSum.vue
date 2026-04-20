<script lang="ts" setup>
import ChartWrapper from './ChartWrapper.vue'
import RiskType from './RiskType.vue'
import { panelHttp } from '@/utils/axios/index.ts'
import { ref, onMounted, onUnmounted, inject, h } from 'vue'
import { useECharts } from '@/hooks/web/useECharts'

defineProps<{
  left?: boolean
}>()

interface RiskData {
  value: number
  indicator_name: string
}

const riskData = ref({
  风险总数: 0,
  重大风险: 0,
  较大风险: 0,
  一般风险: 0,
  低风险: 0,
})
const is16_9 = inject('is16_9', false)
const isSmall = inject('isSmall', false)

const riskConfig = [
  { label: '风险总数', color: '#fff' },
  { label: '重大风险', color: '#F56C6C' },
  { label: '较大风险', color: '#E6A23C' },
  { label: '一般风险', color: '#E6E23C' },
  { label: '低风险', color: '#409EFF' },
]
const emit = defineEmits<{
  (e: 'showRiskDetail', riskType: string): void
}>()

// 点击风险类型
const handleRiskClick = (riskType: string) => {
  emit('showRiskDetail', riskType)
}

// 获取风险统计数据
const fetchData = async () => {
  try {
    // Mock数据
    const mockRiskData = [
      { indicator_name: '风险总数', value: 184 },
      { indicator_name: '重大风险', value: 13 },
      { indicator_name: '较大风险', value: 39 },
      { indicator_name: '一般风险', value: 97 },
      { indicator_name: '低风险', value: 35 }
    ]
    
    mockRiskData.forEach((item: RiskData) => {
      riskData.value[item.indicator_name as keyof typeof riskData.value] = item.value
    })
  } catch (error) {
    console.error('获取数据失败:', error)
  }
}

// 设置定时器
let timer: NodeJS.Timeout | null = null

const startTimer = () => {
  fetchData()
  updateChart()
  timer = setInterval(fetchData, 6 * 60 * 60 * 1000)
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

// 新增的部分
interface RiskAreaData {
  areaname: string
  level: string
  value: number
  stat_time: string
}

const chartRef = ref<HTMLElement>()
const { setOptions } = useECharts(chartRef as Ref<HTMLDivElement>)

// 处理数据
const processData = (data: RiskAreaData[]) => {
  const areas = Array.from(new Set(data.map((item) => item.areaname)))

  const lowRisk = areas.map((area) => {
    const item = data.find((d) => d.areaname === area && d.level === '低风险')
    return item ? item.value : 0
  })

  const normalRisk = areas.map((area) => {
    const item = data.find((d) => d.areaname === area && d.level === '一般风险')
    return item ? item.value : 0
  })

  const highRisk = areas.map((area) => {
    const item = data.find((d) => d.areaname === area && d.level === '较大风险')
    return item ? item.value : 0
  })

  const seriousRisk = areas.map((area) => {
    const item = data.find((d) => d.areaname === area && d.level === '重大风险')
    return item ? item.value : 0
  })

  return {
    areas,
    lowRisk,
    normalRisk,
    highRisk,
    seriousRisk,
  }
}

// 添加一个处理borderRadius的函数
const getBorderRadius = (data: number[], index: number, currentValue: number) => {
  if (currentValue === 0) return [0, 0, 0, 0]

  // 找到当前位置之前的所有非零值的和
  const previousSum = data.slice(0, index).reduce((sum, val) => sum + (val || 0), 0)
  // 找到当前位置之后的所有非零值的和
  const afterSum = data.slice(index + 1).reduce((sum, val) => sum + (val || 0), 0)

  // 如果是唯一的非零值，则上下都要圆角
  if (previousSum === 0 && afterSum === 0) {
    return [30, 30, 30, 30]
  }
  // 如果是最底部的非零值，则只有底部圆角
  if (previousSum === 0) {
    return [0, 0, 30, 30]
  }
  // 如果是最顶部的非零值，则只有顶部圆角
  if (afterSum === 0) {
    return [30, 30, 0, 0]
  }
  // 中间的非零值没有圆角
  return [0, 0, 0, 0]
}

// 获取数据并更新图表
const updateChart = async () => {
  try {
    // Mock数据
    const mockAreaData = [
      { areaname: '综采工', level: '低风险', value: 3, stat_time: '2024-01-01' },
      { areaname: '综采工', level: '一般风险', value: 2, stat_time: '2024-01-01' },
      { areaname: '掘进工', level: '低风险', value: 2, stat_time: '2024-01-01' },
      { areaname: '掘进工', level: '较大风险', value: 1, stat_time: '2024-01-01' },
      { areaname: '运输巷', level: '低风险', value: 3, stat_time: '2024-01-01' },
      { areaname: '运输巷', level: '一般风险', value: 1, stat_time: '2024-01-01' },
      { areaname: '通风巷', level: '低风险', value: 2, stat_time: '2024-01-01' },
      { areaname: '通风巷', level: '重大风险', value: 1, stat_time: '2024-01-01' },
      { areaname: '机电硐', level: '低风险', value: 2, stat_time: '2024-01-01' },
      { areaname: '机电硐', level: '较大风险', value: 1, stat_time: '2024-01-01' }
    ]
    
    const { areas, lowRisk, normalRisk, highRisk, seriousRisk } = processData(mockAreaData)

    // 为每个区域创建完整的数据数组
    const areaDataArrays = areas.map((_, idx) => [
      lowRisk[idx] || 0,
      normalRisk[idx] || 0,
      highRisk[idx] || 0,
      seriousRisk[idx] || 0,
    ])

    const option = {
      tooltip: {
        show: false,
      },
      grid: {
        top: '5%',
        bottom: '25%',
        left: '5%',
        right: '5%',
        height: '70%',
      },
      xAxis: {
        type: 'category',
        data: areas,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: {
          color: '#fff',
          fontSize: 12,
          interval: 0,
          formatter: (value: string) => {
            // 限制每行最多4个字符
            if (value.length <= 4) return value

            // 超过4个字符的情况下分行处理
            return value.slice(0, 4)
          },
          lineHeight: 16,
          padding: [10, 0, 0, 0],
          width: 40, // 限制标签宽度
          overflow: 'break', // 文字超出时换行
        },
      },
      yAxis: {
        type: 'value',
        show: false,
      },
      series: [
        {
          name: '低风险',
          type: 'bar',
          stack: 'total',
          data: lowRisk.map((value, dataIndex) => ({
            value,
            itemStyle: {
              color: '#409EFF',
              borderRadius: getBorderRadius(areaDataArrays[dataIndex], 0, value),
            },
          })),
          barWidth: 20,
          shadowColor: '#409EFF',
          shadowBlur: 10,
          barCategoryGap: '50%', // 调整柱子之间的间距
        },
        {
          name: '一般风险',
          type: 'bar',
          stack: 'total',
          data: normalRisk.map((value, dataIndex) => ({
            value,
            itemStyle: {
              color: '#E6E23C',
              borderRadius: getBorderRadius(areaDataArrays[dataIndex], 1, value),
            },
          })),
          barWidth: 20,
          shadowColor: '#E6E23C',
          shadowBlur: 10,
          barCategoryGap: '50%', // 调整柱子之间的间距
        },
        {
          name: '较大风险',
          type: 'bar',
          stack: 'total',
          data: highRisk.map((value, dataIndex) => ({
            value,
            itemStyle: {
              color: '#E6A23C',
              borderRadius: getBorderRadius(areaDataArrays[dataIndex], 2, value),
            },
          })),
          barWidth: 20,
          shadowColor: '#E6A23C',
          shadowBlur: 10,
          barCategoryGap: '50%', // 调整柱子之间的间距
        },
        {
          name: '重大风险',
          type: 'bar',
          stack: 'total',
          data: seriousRisk.map((value, dataIndex) => ({
            value,
            itemStyle: {
              color: '#F56C6C',
              borderRadius: getBorderRadius(areaDataArrays[dataIndex], 3, value),
            },
          })),
          barWidth: 20,
          shadowColor: '#F56C6C',
          shadowBlur: 10,
          barCategoryGap: '50%', // 调整柱子之间的间距
        },
      ],
    }

    setOptions(option)
  } catch (error) {
    console.error('获取数据失败:', error)
  }
}
</script>

<template>
  <ChartWrapper title="安全风险" chartName="risk-sum" :left="left">
    <div class="risk-sum-container" :class="{ 'risk-sum-container_16_9': is16_9 }">
      <div class="risk-sum-inner">
        <div
          v-for="item in riskConfig"
          :key="item.label"
          class="data-cell"
          @click="handleRiskClick(item.label)">
          <div class="upper-part">{{ item.label }}</div>
          <div class="lower-part" :style="{ color: item.color }">
            {{ riskData[item.label as keyof typeof riskData] }}
          </div>
        </div>
      </div>
      <div class="echarts-container" :class="{ 'echarts-container_small': isSmall }">
        <div class="echarts">
          <div ref="chartRef" class="echarts-area"></div>
        </div>
        <div class="echarts">
          <div ref="chartRef2" class="echarts-area">
            <RiskType />
          </div>
        </div>
      </div>
    </div>
  </ChartWrapper>
</template>

<style lang="less" scoped>
.risk-sum-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  padding-top: 20px;
  border-radius: 16px;
  .risk-sum-inner {
    height: 30%;
    box-sizing: border-box;
    width: 100%;
    border-radius: 16px;
    background: rgba(0, 8, 10, 0.25);
    backdrop-filter: blur(10px);
    display: flex;
    justify-content: space-around;
    align-items: center;

    .data-cell {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;

      .upper-part {
        font-size: 14px;
        color: #ffffff;
        opacity: 0.8;
      }

      .lower-part {
        font-family: 'Arial', sans-serif;
        font-size: 32px;
        font-weight: bold;
        line-height: 1;
        // text-shadow: 0 0 15px currentColor;
      }
    }
  }

  .echarts-container {
    display: flex;
    width: 100%;
    height: 65%;
    justify-content: space-between;
    margin-top: 20px;
    .echarts {
      width: 100%;
      height: 100%;
      border-radius: 16px;
      opacity: 1;
      background: rgba(0, 8, 10, 0.25);
      .echarts-area {
        width: 100%;
        height: 100%;
      }
    }
  }
}
.risk-sum-container_16_9 {
  padding-top: 0.8%;
  border-radius: 16px;
  .risk-sum-inner {
    padding: 1% 1.2%;
    border-radius: 16px;
    .data-cell {
      gap: 0.3%;

      .upper-part {
        font-size: 0.6vw;
      }

      .lower-part {
        font-size: 1.4vw;
      }
    }
  }

  .echarts-container {
    margin-top: 0.8%;
    .echarts {
      border-radius: 16px;
    }
  }
}
</style>
