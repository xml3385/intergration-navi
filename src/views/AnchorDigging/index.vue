<script lang="ts" setup>
import { useRouter } from 'vue-router'
import BeReturn from '~icons/home/beReturn'
import { ref } from 'vue'
import OpePanel from './OpePanel.vue'
import BasicInfo  from './BasicInfo.vue'
import { useEventListener } from '@vueuse/core'

const router = useRouter()
const isLoading = ref(true)
const currentEquipmentId = ref<string>('')

function back() {
  router.push('/juejin')
}

function handleIframeLoad() {
  isLoading.value = false
}

function handleClose() {
  currentEquipmentId.value = ''
}

useEventListener(window, 'message', (event) => {
  if (event.data.type === 'AnchorDigging') {
    const { id } = event.data.payload
    currentEquipmentId.value = id
  }
})
</script>

<template>
  <div class="iframe-wrapper">
    <iframe
      id="anchor-digging-iframe"
      src="/bigview/explode/Explode_JMJ.html"
      width="100%"
      frameborder="0"
      @load="handleIframeLoad"
      height="100%"></iframe>

    <!-- 添加加载动画 -->
    <div v-if="isLoading" class="loading-wrapper">
      <el-loading-component></el-loading-component>
    </div>

    <el-button @click="back" class="back-button" circle type="primary">
      <el-icon :size="16" :color="'#fff'"><BeReturn /></el-icon>
    </el-button>

    <OpePanel />
    <BasicInfo v-if="currentEquipmentId" :equipment-id="currentEquipmentId" @close="handleClose" />
  </div>
</template>

<style lang="less" scoped>
.iframe-wrapper {
  height: 100%;
  position: relative;
  background: #28282a;
}

.back-button {
  position: absolute;
  top: 60px;
  right: 10px;
  z-index: 10;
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
</style>
