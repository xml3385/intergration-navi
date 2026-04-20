<script lang="ts" setup>
import { ref, onMounted, onUnmounted, inject } from 'vue'
import ChartWrapper from './ChartWrapper.vue'
import { panelHttp } from '@/utils/axios/index.ts'
import * as echarts from 'echarts'
import ProductDataItem from './components/ProductDataItem.vue'

defineProps<{
  left?: boolean
}>()

const dailyData = ref<Record<string, string>>({
  日产量: '-',
  日掘进进尺: '-',
  日洗煤量: '-',
  日销量: '-',
  日抽放打钻进尺: '-',
})
const monthlyData = ref<Record<string, string>>({
  月累计产量: '-',
  月累计掘进进尺: '-',
  月累计洗煤量: '-',
  月累计销量: '-',
  月累计抽放打钻进尺: '-',
})
const completionData = ref<Record<string, string>>({
  产量完成度: '-',
  掘进完成度: '-',
  洗煤完成度: '-',
  销售完成度: '-',
  抽放完成度: '-',
})
const costData = ref({
  月吨煤耗电成本: '0',
  上月累计用电: '0',
  昨日人均产量: '0',
  日综采开机率: '0',
  日主运开机率: '0',
  日累计下井人数: '0',
})
const currentDate = ref('-')
const is16_9 = inject('is16_9', false)
const isSmall = inject('isSmall', false)
const chartRefs = ref<HTMLElement[]>([])
const chartInstances: echarts.ECharts[] = []

const formatDate = (dateStr: string) => {
  try {
    const date = new Date(dateStr)
    return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`
  } catch {
    return '****'
  }
}

const createRingChart = (element: HTMLElement, value: number, title: string) => {
  const chart = echarts.init(element)

  const option = {
    series: [
      {
        type: 'gauge',
        radius: '100%',
        startAngle: 90,
        endAngle: -270,
        pointer: {
          show: false,
        },
        progress: {
          show: true,
          overlap: false,
          roundCap: true,
          clip: false,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
              {
                offset: 0,
                color: '#4BFFB5',
              },
              {
                offset: 1,
                color: '#2E8AE6',
              },
            ]),
          },
        },
        axisLine: {
          lineStyle: {
            width: 8,
            color: [[1, 'rgba(255, 255, 255, 0.1)']],
          },
        },
        splitLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          show: false,
        },
        title: {
          show: false,
        },
        detail: {
          show: false,
        },
        data: [
          {
            value: value,
            name: title,
          },
        ],
      },
    ],
  }

  chart.setOption(option)
  return chart
}

// 更新图表的函数
const updateCharts = () => {
  const titles = ['产量完成度', '洗煤完成度', '销售完成度', '掘进完成度', '抽放完成度']

  chartRefs.value.forEach((ref, index) => {
    if (ref) {
      const value = parseInt(completionData.value[titles[index]] || '0')
      if (chartInstances[index]) {
        chartInstances[index].dispose()
      }
      chartInstances[index] = createRingChart(ref, value, titles[index])
    }
  })
}

// 监听窗口大小变化
const handleResize = () => {
  chartInstances.forEach((chart) => {
    chart?.resize()
  })
}

// 获取数据的函数
const fetchData = async () => {
  try {
    // Mock数据 - 日产量和日掘进进尺
    currentDate.value = formatDate(new Date().toISOString())
    dailyData.value['日产量'] = '9129'
    dailyData.value['日掘进进尺'] = '30'

    // Mock数据 - 月累计数据
    monthlyData.value['月累计产量'] = '150874'
    monthlyData.value['月累计掘进进尺'] = '447'

    // Mock数据 - 计划完成度
    completionData.value['产量完成度'] = '60%'
    completionData.value['掘进完成度'] = '74%'

    // Mock数据 - 日洗煤量
    dailyData.value['日洗煤量'] = '7830'

    // Mock数据 - 月累计洗煤量
    monthlyData.value['月累计洗煤量'] = '151030'

    // Mock数据 - 洗煤计划完成度
    completionData.value['洗煤完成度'] = '63%'

    // Mock数据 - 日销量
    dailyData.value['日销量'] = '7616'

    // Mock数据 - 月累计销量
    monthlyData.value['月累计销量'] = '159608'

    // Mock数据 - 销售计划完成度
    completionData.value['销售完成度'] = '63%'

    // Mock数据 - 日抽放打钻进尺
    dailyData.value['日抽放打钻进尺'] = '1486'

    // Mock数据 - 月累计抽放进尺
    monthlyData.value['月累计抽放打钻进尺'] = '15124'

    // Mock数据 - 抽放计划完成度
    completionData.value['抽放完成度'] = '65%'

    // Mock数据 - 成本数据
    costData.value['月吨煤耗电成本'] = '12'
    costData.value['上月累计用电'] = '8242280'
    costData.value['昨日人均产量'] = '9'
    costData.value['日综采开机率'] = '56'
    costData.value['日主运开机率'] = '75'
    costData.value['日累计下井人数'] = '974'

    // 在所有数据获取完成后更新图表
    await Promise.resolve() // 等待 DOM 更新
    updateCharts()
  } catch (error) {
    console.error('获取数据失败:', error)
  }
}

// 添加定时器相关代码
let timer: NodeJS.Timer | null = null

const startTimer = () => {
  fetchData() // 立即执行一次
  timer = setInterval(fetchData, 6 * 60 * 60 * 1000) // 每6小时执行一次
}

onMounted(() => {
  startTimer()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  chartInstances.forEach((chart) => {
    chart?.dispose()
  })
  if (timer) {
    clearInterval(timer)
    timer = null
  }
})
</script>

<template>
  <ChartWrapper title="生产指标" chartName="product-data" :left="left">
    <div
      class="product-data"
      :class="{ 'product-data-16-9': is16_9, 'product-data-small': isSmall }">
      <div class="cost-data">
        <ProductDataItem
          :titles="{
            daily: '日产量',
            monthly: '月累计产量',
            completion: '完成计划',
          }"
          :dailyProduction="dailyData['日产量']"
          :monthlyProduction="monthlyData['月累计产量']"
          :completionRate="completionData['产量完成度']"
          :unit="'吨'"
          :dailyColor="'#48bcff'"
          :monthlyColor="'#64f866'"
          :rateColor="'linear-gradient(180deg, #2196F3 0%, #00BCD4 100%)'" />

        <ProductDataItem
          :titles="{
            daily: '日洗煤量',
            monthly: '月累计洗煤量',
            completion: '完成计划',
          }"
          :dailyProduction="dailyData['日洗煤量']"
          :monthlyProduction="monthlyData['月累计洗煤量']"
          :completionRate="completionData['洗煤完成度']"
          :unit="'吨'"
          :dailyColor="'#48bcff'"
          :monthlyColor="'#64f866'"
          :rateColor="'linear-gradient(180deg, #2196F3 0%, #00BCD4 100%)'" />

        <ProductDataItem
          :titles="{
            daily: '日销量',
            monthly: '月累计销量',
            completion: '完成计划',
          }"
          :dailyProduction="dailyData['日销量']"
          :monthlyProduction="monthlyData['月累计销量']"
          :completionRate="completionData['销售完成度']"
          :unit="'吨'"
          :dailyColor="'#48bcff'"
          :monthlyColor="'#64f866'"
          :rateColor="'linear-gradient(180deg, #2196F3 0%, #00BCD4 100%)'" />

        <ProductDataItem
          :titles="{
            daily: '日掘进进尺',
            monthly: '月累计掘进进尺',
            completion: '完成计划',
          }"
          :dailyProduction="dailyData['日掘进进尺']"
          :monthlyProduction="monthlyData['月累计掘进进尺']"
          :completionRate="completionData['掘进完成度']"
          :unit="'米'"
          :dailyColor="'#48bcff'"
          :monthlyColor="'#64f866'"
          :rateColor="'linear-gradient(180deg, #2196F3 0%, #00BCD4 100%)'" />

        <ProductDataItem
          :titles="{
            daily: '日抽放打钻进尺',
            monthly: '月累计抽放打钻进尺',
            completion: '完成计划',
          }"
          :dailyProduction="dailyData['日抽放打钻进尺']"
          :monthlyProduction="monthlyData['月累计抽放打钻进尺']"
          :completionRate="completionData['抽放完成度']"
          :unit="'米'"
          :dailyColor="'#48bcff'"
          :monthlyColor="'#64f866'"
          :rateColor="'linear-gradient(180deg, #2196F3 0%, #00BCD4 100%)'" />

        <div class="cost-data-row">
          <div class="cost-data-item">
            <div class="title">
              月吨煤
              <br />
              耗电成本
            </div>
            <div class="value">{{ costData['月吨煤耗电成本'] }}</div>
            <div class="unit">元/吨</div>
          </div>
          <div class="cost-data-item">
            <div class="title">
              上月
              <br />
              累计用电
            </div>
            <div class="value">{{ costData['上月累计用电'] }}</div>
            <div class="unit">度</div>
          </div>
          <div class="cost-data-item">
            <div class="title">
              昨日
              <br />
              人均产量
            </div>
            <div class="value">{{ costData['昨日人均产量'] }}</div>
            <div class="unit">吨/人</div>
          </div>
        </div>

        <div class="cost-data-row">
          <div class="cost-data-item">
            <div class="title">
              日综采
              <br />
              开机率
            </div>
            <div class="value">{{ costData['日综采开机率'] }}</div>
            <div class="unit">%</div>
          </div>
          <div class="cost-data-item">
            <div class="title">
              日主运
              <br />
              开机率
            </div>
            <div class="value">{{ costData['日主运开机率'] }}</div>
            <div class="unit">%</div>
          </div>
          <div class="cost-data-item">
            <div class="title">
              日累计
              <br />
              下井人数
            </div>
            <div class="value">{{ costData['日累计下井人数'] }}</div>
            <div class="unit">人</div>
          </div>
        </div>
      </div>
    </div>
    <!-- <div class="center-data-item" v-if="!is16_9">
      <div class="data-box">
        <div class="label">今日产量(吨)</div>
        <div class="value">{{ dailyData['日产量'] }}</div>
      </div>
      <div class="data-box">
        <div class="label">今日进尺(米)</div>
        <div class="value">{{ dailyData['日掘进进尺'] }}</div>
      </div>
      <div class="data-box">
        <div class="label">今日销售(吨)</div>
        <div class="value">{{ dailyData['日销量'] }}</div>
      </div>
    </div> -->
  </ChartWrapper>
</template>

<style lang="less" scoped>
.product-data {
  height: 100%;
  display: flex;
  flex-direction: column;

  .cost-data {
    width: 100%;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: clamp(6px, 1vh, 12px);
    margin-top: 8px;

    .cost-data-item {
      box-sizing: border-box;
      flex: 1;
      min-height: 0;
      background: rgba(0, 8, 10, 0.25);
      backdrop-filter: blur(5px);
      border-radius: 24px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      position: relative;

      // &::before {
      //   content: '';
      //   position: absolute;
      //   inset: 0;
      //   border-radius: 24px;
      //   box-shadow: inset 0 0 20px rgba(0, 0, 0, 0.5);
      // }

      .title {
        color: #ffffff;
        font-size: 14px;
        text-align: center;
        opacity: 0.8;
        white-space: pre-line;
      }

      .value {
        font-family: 'Arial', sans-serif;
        font-size: 28px;
        color: #64f866;
        font-weight: bold;
        // text-shadow: 0 0 15px currentColor;
        line-height: 1;
      }

      .unit {
        color: #ffffff;
        font-size: 14px;
        opacity: 0.8;
      }
    }

    .cost-data-row {
      display: flex;
      gap: clamp(6px, 1vh, 12px);
      flex: 1;
      min-height: 0;
    }
  }
}

.product-data-16-9 {
  .cost-data {
    gap: clamp(4px, 0.8vh, 10px);
    margin-top: 0.5%;

    .cost-data-row {
      gap: clamp(4px, 0.8vh, 10px);
    }

    .cost-data-item {
      border-radius: 16px !important;
      .title {
        font-size: 0.6vw !important;
      }

      .value {
        font-size: 1.2vw !important;
      }

      .unit {
        font-size: 0.6vw !important;
      }
    }
  }
}

.product-data-small {
  .cost-data {
    gap: clamp(4px, 0.6vh, 8px);

    .cost-data-row {
      gap: clamp(4px, 0.6vh, 8px);
    }
  }
}
</style>
