<script lang="ts" setup>
import { useRouter } from 'vue-router'
import { useEventListener } from '@vueuse/core'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import { useShowLeftPart } from './store/useChartStatus'

const router = useRouter()
const showAllChartStore = useShowLeftPart()

// 以下消息基本来自编辑器页面
useEventListener(window, 'message', (event) => {
  if (event.data.type === 'MQTT_MESSAGE') {
    if (event.data.code === 'T1_MINING_ASSISTANT') {
      showAllChartStore.showDataAssistant = true
      showAllChartStore.showNavigator = false
    } else if (event.data.code === 'T2_SAFETY_REGULATION_ASSISTANT') {
      showAllChartStore.showMineAssistant = true
      showAllChartStore.showNavigator = false
    }
  }

  if (event.data?.type === 'navigator') {
    if (event.data?.payload?.type === 'home') {
      router.push('/home')
    } else if (event.data?.payload?.type === 'cmj3d') {
      console.log('cmj3d', event.data.payload)
      router.push('/shearer')
    } else if (event.data?.payload?.type === 'jmj3d') {
      console.log('jmj3d', event.data.payload)
      router.push('/anchor-digging')
    } else {
      router.push(`/gas-drainage?id=${event.data.payload.type}`)
    }
  }
})
</script>

<template>
  <el-config-provider :locale="zhCn">
    <router-view :key="$route.fullPath"></router-view>
  </el-config-provider>
</template>
