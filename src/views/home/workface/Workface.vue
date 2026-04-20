<script lang="ts" setup>
import { useRouter } from 'vue-router'
import BeReturn from '~icons/home/beReturn'
import { ref } from 'vue'
import { getEditorPreviewUrl } from '@/utils/env'

const router = useRouter()
const isLoading = ref(true)

function back() {
  router.push('/home')
}

function handleIframeLoad() {
  isLoading.value = false
}
</script>

<template>
  <div class="iframe-wrapper">
    <iframe 
      class="iframe" 
      :src="getEditorPreviewUrl('4e600145-a02d-4146-b4d1-76d7fe703b69')"
      @load="handleIframeLoad"
    ></iframe>

    <!-- 添加加载动画 -->
    <div v-if="isLoading" class="loading-wrapper">
      <el-loading-component></el-loading-component>
    </div>

    <el-button @click="back" class="back-button" circle type="primary">
      <el-icon :size="16" :color="'#fff'"><BeReturn /></el-icon>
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
  background: #28282a;
  color: '#000';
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
