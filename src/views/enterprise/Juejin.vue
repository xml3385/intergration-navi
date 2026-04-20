<script lang="ts" setup>
import { useRouter } from 'vue-router'
import BeReturn from '~icons/home/beReturn'
import Home from '~icons/home/home'
import { ref, onMounted } from 'vue'
import { getEditorPreviewUrl } from '@/utils/env'

const router = useRouter()
const isLoading = ref(true)
const showOverlay = ref(true)

function back() {
  router.push('/home')
}

function handleIframeLoad() {
  isLoading.value = false
}

onMounted(() => {
  setTimeout(() => {
    showOverlay.value = false
  }, 1000)
})
</script>

<template>
  <div class="iframe-wrapper">
    <!-- 添加临时蒙层 -->
    <div v-if="showOverlay" class="temp-overlay"></div>
    
    <iframe 
      class="iframe" 
      :src="getEditorPreviewUrl('78dfbc8a-a4f8-496c-a3ca-9596ea7f1e88')"
      @load="handleIframeLoad"
      style="background: #28282a"
    ></iframe>

    <!-- 添加加载动画 -->
    <div v-if="isLoading" class="loading-wrapper">
      <el-loading-component></el-loading-component>
    </div>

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
