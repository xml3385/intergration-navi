<script setup lang="ts">
import { panelHttp } from '@/utils/axios'
import { ref, onMounted, onUnmounted } from 'vue'

defineProps<{
  showModalA?: () => void
  showModalB?: () => void
  showModalMonitor: () => void
}>()

// 定义设备状态数据
const deviceStatus = ref({
  S201: 0,
  S151: 0,
  S302: 0,
  S333: 0,
})
let timer: NodeJS.Timer | null = null

// 获取数据的函数
const fetchData = async () => {
  try {
    const res = await panelHttp.get('xixuanapi/Dashboard/Action/Cockpit/MainDeviceStatus')
    if (res.sta) {
      deviceStatus.value = res.res
    }
  } catch (error) {
    console.error('获取数据失败:', error)
  }
}

// 计算状态文本
const getStatusText = (status: number) => {
  return status === 0 ? '停止' : '运行'
}

// 计算状态类名
const getStatusClass = (status: number) => {
  return status === 0 ? 'stopped' : 'running'
}

// 调用获取数据函数
onMounted(() => {
  fetchData()
  // 可以添加定时刷新
  timer = setInterval(fetchData, 60000) // 1分钟刷新一次
})

onUnmounted(() => {
  if (timer) {
    clearInterval(timer) // 清除定时器
  }
})
</script>

<template>
  <div class="device-status">
    <div class="status-container">
      <!-- 设备状态部分 -->
      <div class="status-list">
        <!-- 201皮带 -->
        <div class="status-item">
          <div class="device-name">201皮带</div>
          <div class="status-label">运行状态</div>
          <div :class="['status-value', getStatusClass(deviceStatus.S201)]">
            {{ getStatusText(deviceStatus.S201) }}
          </div>
        </div>

        <!-- 151皮带 -->
        <div class="status-item">
          <div class="device-name">151皮带</div>
          <div class="status-label">运行状态</div>
          <div :class="['status-value', getStatusClass(deviceStatus.S151)]">
            {{ getStatusText(deviceStatus.S151) }}
          </div>
        </div>

        <!-- 302浅槽 -->
        <div class="status-item">
          <div class="device-name">302浅槽</div>
          <div class="status-label">运行状态</div>
          <div :class="['status-value', getStatusClass(deviceStatus.S302)]">
            {{ getStatusText(deviceStatus.S302) }}
          </div>
        </div>

        <!-- 333浅槽 -->
        <div class="status-item">
          <div class="device-name">333浅槽</div>
          <div class="status-label">运行状态</div>
          <div :class="['status-value', getStatusClass(deviceStatus.S333)]">
            {{ getStatusText(deviceStatus.S333) }}
          </div>
        </div>
      </div>

      <!-- 按钮组 -->
      <div class="button-list">
        <button class="system-btn" @click="showModalA">A系统工况</button>
        <button class="system-btn" @click="showModalB">B系统工况</button>
        <button class="system-btn" @click="showModalMonitor">视频监控</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.device-status {
  box-sizing: border-box;
  height: calc(18vh - 16px);
  border-radius: 16px;
  opacity: 1;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(60px);
  margin-bottom: 16px;
}

.status-container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding-right: 20%;
  position: relative;
  height: calc(18vh - 16px);
}

.status-list {
  display: flex;
  justify-content: center;
  width: 100%;
  gap: 60px;
}

.status-item {
  color: white;
  text-align: center;
}

.device-name {
  font-size: 20px;
  margin-bottom: 8px;
}

.status-label {
  font-size: 16px;
  color: #8e9ab4;
  margin-bottom: 8px;
}

.status-value {
  font-size: 20px;
}

.stopped {
  color: #ff4d4f;
}

.running {
  color: #52c41a;
}

.button-list {
  position: absolute;
  right: 0;
  width: 20%;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.system-btn {
  background-color: transparent;
  border: none;
  color: #4a90e2;
  padding: 6px 12px;
  cursor: pointer;
  text-align: left;
  font-size: 16px;
}

.system-btn:hover {
  color: #ffffff;
}
</style>
