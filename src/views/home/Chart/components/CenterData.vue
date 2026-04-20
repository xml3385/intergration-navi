<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { panelHttp } from '@/utils/axios/index.ts'

let timer: NodeJS.Timer | null = null
const currentDate = ref('-')

const formatDate = (dateStr: string) => {
  try {
    const date = new Date(dateStr)
    return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`
  } catch {
    return '****'
  }
}

const dailyData = ref<Record<string, string>>({
  日产量: '-',
  日掘进进尺: '-',
  日销量: '-',
})

const getDailyMainData = async () => {
  try {
    const res = await panelHttp.get('/v1.0/smc/wp/production/output_forward_day')
    if (res.data.data?.[0]) {
      currentDate.value = formatDate(res.data.data[0]['d_datetime'])
      dailyData.value['日产量'] = `${Math.floor(res.data.data[0]['日产量'])}`
      dailyData.value['日掘进进尺'] = `${Math.floor(res.data.data[0]['日掘进进尺'])}`
    }
    const res6 = await panelHttp.get('/v1.0/smc/wp/production/selling?interval=1')
    if (res6.data.data?.[0]) {
      dailyData.value['日销量'] = `${Math.floor(res6.data.data[0]['日销量'])}`
    }
  } catch (error) {
    console.error('Failed to fetch daily data', error)
  }
}

const startTimer = () => {
  getDailyMainData()
  timer = setInterval(getDailyMainData, 6 * 60 * 60 * 1000)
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
  <div class="center-data-item">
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
  </div>
</template>

<style lang="less" scoped>
.center-data-item {
  position: absolute;
  top: 80px;
  left: 50vw;
  transform: translateX(-50%);
  width: 714px;
  height: 122px;
  padding: 24px 120px;
  box-sizing: border-box;
  background: linear-gradient(
    90deg,
    rgba(105, 170, 234, 0) 0%,
    rgba(67, 150, 232, 0.3) 52%,
    rgba(105, 170, 234, 0) 100%
  );
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: space-between;

  .data-box {
    text-align: center;

    .label {
      font-family: 'Arial', sans-serif;
      font-size: 20px;
      font-weight: normal;
      line-height: normal;
      color: #ffffff;
    }

    .value {
      margin-top: 15px;
      font-family: 'Arial', sans-serif;
      font-size: 36px;
      font-weight: bold;
      line-height: normal;
      text-align: center;
      color: #00ff03;
    }
  }
}
</style>
