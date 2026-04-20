<script lang="ts" setup>
import { useRouter } from 'vue-router'
import Home from '~icons/home/home'
import { ref, onMounted } from 'vue'
import { getEditorPreviewUrl } from '@/utils/env'
import ShearInfo from '@/views/Shearer/ShearInfo.vue'
import { useEventListener } from '@vueuse/core'

const router = useRouter()
const isLoading = ref(true)
const showOverlay = ref(true)
const selectedEquipmentId = ref<string>('')
const showEquipmentInfo = ref(false)

function back() {
  router.push('/home')
}

function handleIframeLoad() {
  isLoading.value = false
}

function handleCloseEquipmentInfo() {
  showEquipmentInfo.value = false
  selectedEquipmentId.value = ''
}

// 监听 shearer message 消息
useEventListener(window, 'message', (event) => {
  if (event.data.type === 'shearer') {
    const { id } = event.data.payload
    selectedEquipmentId.value = id
    showEquipmentInfo.value = true
  }
})

onMounted(() => {
  setTimeout(() => {
    showOverlay.value = false
  }, 1000)
})
</script>

<template>
  <div class="iframe-wrapper">
    <iframe
      class="iframe"
      :src="getEditorPreviewUrl('5bc45c04-6545-470b-9d96-259cbef91bc3')"
      @load="handleIframeLoad"
      style="background: #28282a"></iframe>

    <ShearInfo
      v-if="showEquipmentInfo && selectedEquipmentId"
      :equipment-id="selectedEquipmentId"
      @close="handleCloseEquipmentInfo" />

    <el-button @click="back" class="back-button" size="large" circle type="primary">
      <el-icon class="back-icon" :size="20" :color="'#fff'"><Home /></el-icon>
    </el-button>
  </div>
</template>

<style lang="less" scoped>
.iframe-wrapper {
  height: 100%;
  position: relative;
  background: #28282a;
}

.iframe {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border: none;
  background: #28282a !important;
  color: '#000';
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
