<script lang="ts" setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Home from '~icons/home/home'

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
      ref="shearerIframe"
      id="shearer-iframe"
      src="http://10.200.206.111:30666/#/"
      width="100%"
      frameborder="0"
      @load="handleIframeLoad"
      height="100%"></iframe>

    <!-- 添加加载动画 -->
    <div v-if="isLoading" class="loading-wrapper">
      <el-loading-component></el-loading-component>
    </div>

    <el-button @click="back" class="back-button" circle type="primary">
      <el-icon :size="16" :color="'#fff'"><Home /></el-icon>
    </el-button>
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
  left: 10px;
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
