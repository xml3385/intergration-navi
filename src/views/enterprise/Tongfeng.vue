<script lang="ts" setup>
import { useRouter, useRoute } from 'vue-router'
import Home from '~icons/home/home'
import { ref, onMounted, h, watchEffect } from 'vue'
import Tabbar from './Tabbar/index.vue'
import { getEditorPreviewUrl } from '@/utils/env'

const router = useRouter()
const route = useRoute()
const isLoading = ref(true)
const showOverlay = ref(true)
const pageConfigs = [
  {
    title: '上寺头智能通风系统',
    url: getEditorPreviewUrl('d9b21659-554a-4be5-b49e-b914bbf1217e'),
  },
  {
    title: '塔里智能通风系统',
    url: getEditorPreviewUrl('b7bd5dd8-7ff1-4373-b96b-cfce8e6dda98'),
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
    router.push(`/enterprise/tongfeng/${index}`)
  },
}))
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

    <iframe class="iframe" :src="src" @load="handleIframeLoad" style="background: #28282a"></iframe>

    <!-- 添加加载动画 -->
    <div v-if="isLoading" class="loading-wrapper">
      <el-loading-component></el-loading-component>
    </div>

    <el-button @click="back" class="back-button" size="large" circle type="primary">
      <el-icon class="back-icon" :size="20" :color="'#fff'"><Home /></el-icon>
    </el-button>

    <Tabbar
      :width="480"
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

  .main-bar {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    z-index: 10;
    bottom: 24px;
  }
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
