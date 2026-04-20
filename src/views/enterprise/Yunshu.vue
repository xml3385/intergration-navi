<script lang="ts" setup>
import { useRouter, useRoute } from 'vue-router'
import Home from '~icons/home/home'
import { Close } from '@element-plus/icons-vue'
import { ref, onMounted, h, watchEffect, watch } from 'vue'
import Tabbar from './Tabbar/index.vue'
import { getEditorPreviewUrl } from '@/utils/env'
import MqttLineChart from '@/components/echarts/MqttLineChart.vue'
import { useMqtt } from '@/hooks/useMqtt'
import { useMqttDataProcessor } from '@/hooks/useMqttDataProcessor'
import { useEventListener } from '@vueuse/core'

const mqttTopic = ref('edgex/events/device/device-time-series/IoTDB-Device/IotDB-Device01/3306皮带电机-current2');
const showChart = ref(false) // 控制图表显示，初始不显示

// 以下消息基本来自编辑器页面
useEventListener(window, 'message', (event) => {
  if (event.data.type === 'dianliu') {
    console.log('dianliu', event.data.payload)
    // 收到消息时显示图表并更新主题
    showChart.value = true
    
    if (event.data.payload.name === '3306' && event.data.payload.no === '1')  {
      mqttTopic.value = 'edgex/events/device/device-time-series/IoTDB-Device/IotDB-Device01/3306皮带电机-current1'
    } else if (event.data.payload.name === '3306' && event.data.payload.no === '2')  {
      mqttTopic.value = 'edgex/events/device/device-time-series/IoTDB-Device/IotDB-Device01/3306皮带电机-current2'
    } else if (event.data.payload.name === '3217' && event.data.payload.no === '1')  {
      mqttTopic.value = 'edgex/events/device/device-time-series/IoTDB-Device/IotDB-Device01/3217皮带电机-current1'
    } else if (event.data.payload.name === '3217' && event.data.payload.no === '2')  {
      mqttTopic.value = 'edgex/events/device/device-time-series/IoTDB-Device/IotDB-Device01/3217皮带电机-current2'
    }
  } 
})

const router = useRouter()
const route = useRoute()
const isLoading = ref(true)
const showOverlay = ref(true)

// MQTT 图表数据和处理器
const { chartData: mqttChartData, updateChartData, clearChartData } = useMqttDataProcessor()
const mqttLineChartRef = ref<InstanceType<typeof MqttLineChart>>()

// MQTT 连接
const {
  isConnected: isMqttConnected,
  connect: connectMqtt,
  subscribe: subscribeMqtt,
  unsubscribe: unsubscribeMqtt,
  onMessage: onMqttMessage,
} = useMqtt({
  // 直连模式配置（当 useNginx 为 false 时使用）
  host: '10.10.61.208',
  port: 30884,
  path: '/mqtt',
  
  // MQTT 基本配置
  clientId: 'yunshu_client_' + Math.random().toString(16).substring(2, 8),
  protocolVersion: 5,
  username: 'root',
  password: 'public',
  
  // Nginx 代理模式配置
  useNginx: true,
  nginxHost: 'minepilot.cn',
  nginxPort: 30110,
  nginxPath: '/yqhmqtt/mqtt',
  useSSL: true, // 使用 wss://
})

// 页面配置数据
const pageConfigs = [
  {
    title: '主煤流',
    url: getEditorPreviewUrl('251373ad-5bdb-4a52-a98a-dcb6766f6984'),
  },
  {
    title: '主斜井',
    url: getEditorPreviewUrl('fd2fc63e-4490-411e-9a40-cd10a7620d6d'),
  },
  {
    title: '主运胶带机',
    url: getEditorPreviewUrl('a8529590-37f2-4799-a37a-9b8b21fcf5f1'),
  },
  {
    title: '3217顺槽胶带机',
    url: getEditorPreviewUrl('436d45e7-e487-4bbb-8c54-1df71225b93e'),
  },
  {
    title: '3306顺槽胶带机',
    url: getEditorPreviewUrl('55d0b027-e20f-42b2-ba27-2e3b82432a54'),
  },
  {
    title: '矸仓胶带机',
    url: getEditorPreviewUrl('1f505e37-42ce-448e-8962-abee03d0cb96'),
  },
  {
    title: '网络拓扑',
    url: getEditorPreviewUrl('7e6a20e8-d508-4721-ad5e-3cd466bb3d27'),
  },
  {
    title: '胶带机头硐室',
    url: getEditorPreviewUrl('47f27a9b-dd59-42bf-8dd9-701ac88464ea'),
  },
]

const src = ref(pageConfigs[0].url)

watchEffect(() => {
  const index = parseInt(route.params.index as string) || 0
  src.value = index >= 0 && index < pageConfigs.length ? pageConfigs[index].url : pageConfigs[0].url
})

const mainMenuItems = pageConfigs.map((config, index) => ({
  component: h('span', {}, config.title),
  onClick: () => {
    router.push(`/enterprise/yunshu/${index}`)
  },
}))

function back() {
  router.push('/home')
}

function handleIframeLoad() {
  isLoading.value = false
}

// 关闭图表
function closeChart() {
  showChart.value = false
  clearChartData()
}

// 获取图表标题
function getChartTitle() {
  // 从 mqttTopic 中提取设备名称
  const match = mqttTopic.value.match(/\/([^/]+)$/)
  if (!match) return '数据'
  
  // 移除 "-current" 但保留数字部分
  // 例如：3306皮带电机-current1 -> 3306皮带电机1
  const title = match[1].replace(/-current/, '')
  return title
}

// MQTT 订阅的主题


// 监听连接状态，连接成功后自动订阅主题
watch(isMqttConnected, (connected) => {
  if (connected) {
    subscribeMqtt(mqttTopic.value, 0)
  }
})

// 监听 mqttTopic 变化，重新订阅新主题
const oldTopicRef = ref<string>('')
watch(mqttTopic, (newTopic) => {
  if (isMqttConnected.value && newTopic !== oldTopicRef.value) {
    // 取消订阅旧主题
    if (oldTopicRef.value) {
      unsubscribeMqtt(oldTopicRef.value)
    }
    // 清空旧数据，准备显示新主题的数据
    clearChartData()
    // 订阅新主题
    subscribeMqtt(newTopic, 0)
    oldTopicRef.value = newTopic
  }
})

// 设置 MQTT 消息处理回调
onMqttMessage((topic: string, message: Buffer) => {
  if (topic === mqttTopic.value) {
    updateChartData(message.toString())
  }
})

onMounted(() => {
  setTimeout(() => {
    showOverlay.value = false
  }, 1000)

  // 建立 MQTT 连接
  connectMqtt()
})
</script>

<template>
  <div class="iframe-wrapper">
    <!-- 添加临时蒙层 -->
    <el-button @click="back" class="back-button" size="large" circle type="primary">
      <el-icon class="back-icon" :size="20" :color="'#fff'"><Home /></el-icon>
    </el-button>

    <div v-if="showOverlay" class="temp-overlay"></div>

    <!-- 始终显示iframe -->
    <iframe class="iframe" :src="src" @load="handleIframeLoad" style="background: #28282a"></iframe>

    <!-- MQTT 折线图 -->
    <div 
      v-if="showChart && mqttChartData.length > 0" 
      class="floating-chart mqtt-chart"
    >
      <div class="chart-header">
        <span class="chart-title">{{ getChartTitle() }}</span>
        <el-icon class="close-icon" @click.stop="closeChart" :size="24">
          <Close />
        </el-icon>
      </div>
      
      <div class="chart-content">
        <MqttLineChart ref="mqttLineChartRef" :data="mqttChartData" />
      </div>
    </div>

    <!-- 添加加载动画 -->
    <div v-if="isLoading" class="loading-wrapper">
      <el-loading-component></el-loading-component>
    </div>

    <Tabbar
      :width="780"
      size="large"
      type="rect"
      :menuItems="mainMenuItems"
      :activeIndex="Number(route.params.index) || 0" />
  </div>
</template>

<style lang="less" scoped>
.iframe-wrapper {
  height: 100%;
  position: relative;
  background: #28282a;
  overflow: hidden;
}

.iframe {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border: none;
  background: #28282a !important;
  color: '#000';
}

.floating-chart {
  position: fixed;
  bottom: 5%;
  left: 50%;
  transform: translateX(-50%);
  width: 1600px;
  max-width: 40vw;
  height: 600px;
  max-height: 30vh;
  background: rgba(42, 42, 42, 0.6);
  border: 1px solid rgba(68, 68, 68, 0.6);
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  z-index: 1000;
  overflow: hidden;
  user-select: none;
}

.chart-header {
  background: rgba(51, 51, 51, 0.6);
  padding: 8px 12px;
  border-bottom: 1px solid rgba(68, 68, 68, 0.6);
  display: flex;
  align-items: center;
  justify-content: space-between;
  user-select: none;
}

.chart-title {
  color: #fff;
  font-size: 24px;
  font-weight: 700;
}

.close-icon {
  color: #fff;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: all 0.3s;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    color: #ff4d4f;
  }
}

.chart-content {
  height: calc(100% - 40px);
  overflow: hidden;
}

.back-button {
  position: absolute;
  top: 60px;
  left: 20px;
  z-index: 10;

  .back-icon {
    font-weight: 700;
  }
}

// 添加加载动画样式
.loading-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #28282a;
  z-index: 5;
}

.temp-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: #28282a;
  z-index: 100;
  animation: fadeOut 0.3s ease 0.7s forwards;
}

@keyframes fadeOut {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}

</style>
