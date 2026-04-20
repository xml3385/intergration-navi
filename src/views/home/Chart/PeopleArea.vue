<script lang="ts" setup>
import { ref, onMounted, onBeforeUnmount, inject } from 'vue'
import { panelHttp } from '@/utils/axios/index.ts'
import ChartWrapper from './ChartWrapper.vue'

defineProps<{
  left?: boolean
}>()

interface AreaDataItem {
  区域: string
  人数: number
  人数上限: number
}

const areaData = ref<AreaDataItem[]>([])
const is16_9 = inject('is16_9', false)
const isSmall = inject('isSmall', false)

const fetchData = async () => {
  try {
    // Mock数据
    const mockData = [
      { 区域: '3306采煤工作面', 人数: 33, 人数上限: 40 },
      { 区域: '3217采煤工作面', 人数: 28, 人数上限: 35 },
      { 区域: '3301回顺掘进工作面', 人数: 21, 人数上限: 25 },
      { 区域: '3218边界回风巷工段掘进工作面', 人数: 14, 人数上限: 20 },
      { 区域: '3216运顺掘进工作面', 人数: 10, 人数上限: 15 },
      { 区域: '3304回顺绕道掘进工作面', 人数: 0, 人数上限: 10 },
    ]
    areaData.value = mockData
  } catch (error) {
    console.error('获取数据失败:', error)
  }
}

// 组件挂载时获取数据
onMounted(() => {
  fetchData()
  const interval = setInterval(fetchData, 60000) // 每分钟更新一次数据
  onBeforeUnmount(() => {
    clearInterval(interval)
  })
})
</script>

<template>
  <ChartWrapper title="人员分布" chartName="people-area" :left="left">
    <div
      class="people-area-1"
      :class="{ 'people-area-1_16_9': is16_9, 'people-area-1_small': isSmall }">
      <div class="data-row-container">
        <div class="data-row" v-for="(item, index) in areaData" :key="index">
          <div class="info-wrapper">
            <span class="label">{{ item.区域 }}</span>
          </div>
          <div class="progress-wrapper">
            <progress class="progress-bar" :value="item.人数" :max="item.人数上限"></progress>
            <span class="count">{{ item.人数 }}</span>
          </div>
        </div>
      </div>
    </div>
  </ChartWrapper>
</template>

<style lang="less" scoped>
.people-area-1 {
  margin-top: 8px;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  border-radius: 16px;
  opacity: 1;
  background: rgba(0, 8, 10, 0.25);
  padding: 12px 16px;
  overflow-y: auto; /* 允许滚动 */
  overflow-x: hidden;

  .data-row-container {
    width: 100%;
  }
  .data-row {
    display: flex;
    flex-direction: column;
    pointer-events: auto;
    margin-bottom: 8px;

    .info-wrapper {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;
    }

    .label {
      font-family: 'Arial', sans-serif;
      font-size: 14px;
      font-weight: 500;
      color: rgba(255, 255, 255, 1);
    }
  }
}

.progress-wrapper {
  display: flex;
  align-items: center;
  height: 16px;

  .progress-bar {
    flex: 1;
    width: 90%;
    height: 12px;
    border-radius: 6px;
    background-color: rgba(255, 255, 255, 0.1);
    appearance: none;
    -webkit-appearance: none;
    -moz-appearance: none;
    margin-right: 12px;
    border: none;
    overflow: hidden;
  }

  .progress-bar::-webkit-progress-value {
    background: linear-gradient(90deg, #00a3ff 0%, #00ff94 100%);
    border-radius: 6px;
  }

  .progress-bar::-webkit-progress-bar {
    background-color: rgba(255, 255, 255, 0.1);
    border-radius: 6px;
  }

  /* Firefox 样式 */
  .progress-bar::-moz-progress-bar {
    background: linear-gradient(90deg, #00a3ff 0%, #00ff94 100%);
    border-radius: 6px;
  }

  .count {
    font-family: 'Arial', sans-serif;
    font-size: 24px;
    font-weight: bold;
    line-height: normal;
    text-align: right;
    letter-spacing: normal;
    color: #48bcff;
    position: relative;
    top: -8px;
    white-space: nowrap;
  }
}

.people-area-1_16_9 {
  margin-top: 0.5%;
  border-radius: 16px;
  padding: 3.2% 3.5%;

  .data-row {
    margin-bottom: 0.4%;
    .info-wrapper {
      margin-bottom: 0.2%;
    }

    .label {
      font-size: 0.6vw;
    }
  }

  .progress-wrapper {
    height: 1.8%;

    .progress-bar {
      border-radius: 6px;
    }

    .count {
      width: 64px;
      font-size: 1.1vw;
      top: -0.5%;
    }
  }
}
// 自定义滚动条样式
.people-area-1::-webkit-scrollbar {
  width: 0px; /* 滚动条宽度 */
}
</style>
