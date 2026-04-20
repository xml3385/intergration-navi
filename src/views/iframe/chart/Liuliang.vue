<script lang="ts" setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { panelHttp } from '@/utils/axios/index.ts'
import ChartWrapper from './ChartWrapper.vue'
import * as echarts from 'echarts'

const areaData = ref([])
const indicators = ref([])
const currentTagId = ref('')
const chartInstance = ref(null)
let timer: NodeJS.Timer | null = null
let interval: NodeJS.Timer | null = null

const initChart = () => {
  const chartDom = document.getElementById('liuliangChart')
  if (chartDom) {
    chartInstance.value = echarts.init(chartDom)
  }
}

const getChartOption = (data) => {
  return {
    tooltip: {
      trigger: 'axis',
      formatter: function (params) {
        const time = new Date(params[0].axisValue).toLocaleTimeString('zh-CN', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
        const value = params[0].data[1].toFixed(3)
        return `${time}<br/>流量: ${value} m³/h`
      },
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
      min: new Date(new Date().setHours(0, 0, 0, 0)),
      max: new Date(),
    },
    yAxis: {
      type: 'value',
      name: '流量(m³/h)',
      axisLabel: {
        formatter: '{value}',
      },
    },
    series: [
      {
        name: '流量趋势',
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

const fetchData = async () => {
  try {
    const data = (await panelHttp.get('xixuanapi/Dashboard/Action/Cockpit/CurrentLiuliang')).data
      .res
    indicators.value = data.map((item) => ({
      name: item.name,
      value: item.value,
      id: item.id,
    }))
  } catch {}
}

const fetchEchartsData = async () => {
  try {
    const res = await panelHttp.get(
      `xixuanapi/Dashboard/Action/AITrend/Trend?tags=${currentTagId.value}`,
    )
    areaData.value = res.data.res?.[0]?.data.data
    chartInstance.value.setOption(getChartOption(areaData.value))
  } catch (error) {
    console.error('获取图表数据失败:', error)
  }
}

function handleIndicatorClick(id) {
  currentTagId.value = id
}

watch(currentTagId, (newVal, oldVal) => {
  if (newVal !== oldVal) {
    fetchEchartsData()
  }
})

onMounted(async () => {
  initChart()
  await fetchData()
  currentTagId.value = indicators.value?.[0]?.id
  timer = setInterval(fetchData, 60000) // 每分钟更新一次数据

  interval = setInterval(() => {
    if (currentTagId.value) {
      fetchEchartsData()
    }
  }, 600000) // 每10分钟更新图表数据
})

onUnmounted(() => {
  clearInterval(interval)
  clearInterval(timer)
})
</script>

<template>
  <ChartWrapper title="流量趋势" chartName="liuliang">
    <div class="density-indicators">
      <div v-for="item in indicators" :key="item.id" class="indicator-item">
        <span @click="handleIndicatorClick(item.id)">{{ item.name }}</span>
        <span class="value" @click="handleIndicatorClick(item.id)">{{ item.value }}</span>
      </div>
    </div>
    <div id="liuliangChart" style="width: 100%; height: 100%"></div>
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
