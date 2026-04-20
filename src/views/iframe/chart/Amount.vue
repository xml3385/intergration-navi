<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { panelHttp } from '@/utils/axios/panelHttp'

const yesterdayRent = ref('12942')
const monthRent = ref('119374')
const yearRent = ref('117681.8')
let timer: NodeJS.Timer | null = null

const fetchData = async () => {
  try {
    const res = await panelHttp.get('xixuanapi/Dashboard/Action/Cockpit/GetAmountSummary?s=1')
    if (res.sta) {
      yesterdayRent.value = res.day.toString()
      monthRent.value = res.month.toString()
      yearRent.value = res.year.toString()
    }
  } catch (error) {
    console.error('获取数据失败:', error)
  }
}

// 检查是否需要发送请求的函数
const checkAndFetch = () => {
  const now = new Date()
  const hours = now.getHours()
  const minutes = now.getMinutes()
  
  // 在00:01和12:00发送请求
  if ((hours === 0 && minutes === 1) || (hours === 12 && minutes === 0)) {
    fetchData()
  }
}

onMounted(() => {
  fetchData() // 初始加载
  // 每分钟检查一次时间
  timer = setInterval(checkAndFetch, 60000)
})

onUnmounted(() => {
  // 清理定时器
  if (timer) {
    clearInterval(timer)
  }
})
</script>

<template>
  <div class="amount-container">
    <div class="amount-item">
      <div class="label">昨日入选</div>
      <div class="neon-number">{{ yesterdayRent }}</div>
      <div class="label">吨</div>
    </div>
    <div class="amount-item">
      <div class="label">本月入选</div>
      <div class="neon-number">{{ monthRent }}</div>
      <div class="label">吨</div>
    </div>
    <div class="amount-item">
      <div class="label">本年入选</div>
      <div class="neon-number">{{ yearRent }}</div>
      <div class="label">吨</div>
    </div>
  </div>
</template>

<style scoped>
.amount-container {
  box-sizing: border-box;
  display: flex;
  justify-content: space-around;
  align-items: center;
  height: 12vh;
  border-radius: 16px;
  opacity: 1;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(60px);
  margin-bottom: 16px;
}

.amount-item {
  text-align: center;
}

.neon-number {
  font-family: 'Digital-7', monospace;
  font-size: 36px;
  color: #00ffff;
  /* text-shadow:
    0 0 10px #00ffff,
    0 0 20px #00ffff,
    0 0 30px #00ffff; */
  margin-bottom: 10px;
}

.label {
  color: #ffffff;
  font-size: 18px;
  opacity: 0.8;
}
</style>
