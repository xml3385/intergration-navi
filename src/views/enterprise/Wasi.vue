<script lang="ts" setup>
import { useRouter } from 'vue-router'
import Home from '~icons/home/home'
import { ref, onMounted, h } from 'vue'
import Tabbar from './Tabbar/index.vue'
import { getEditorPreviewUrl } from '@/utils/env'

const router = useRouter()
const isLoading = ref(true)
const showOverlay = ref(true)
const src = ref(
  getEditorPreviewUrl('03f9c56f-7222-4f17-83fc-683b454b5a9f'),
)
// const mainMenuItems = [
//   {
//     component: h('span', {}, '中央水泵房'),
//     onClick: () => {
//       src.value =
//         'http://10.200.206.111:30651/preview?r=1747724076793&id=3b7f4a9a-1ac5-4e7f-a36d-418d793eea02'
//     },
//   },
//   {
//     component: h('span', {}, '三采区水泵房'),
//     onClick: () => {
//       src.value =
//         'http://10.200.206.111:30651/preview?r=1747454842484&id=49c66dd3-01bc-4d00-a6a7-917c27882e49'
//     },
//   },
//   {
//     component: h('span', {}, '三采区排沙泵'),
//     onClick: () => {
//       src.value =
//         'http://10.200.206.111:30651/preview?r=1747454947687&id=a08a3a39-082b-45ad-9747-3796e2d57d69'
//     },
//   },
//   {
//     component: h('span', {}, '循环供水泵房'),
//     onClick: () => {
//       src.value =
//         'http://10.200.206.111:30651/preview?r=1748337827193&id=91c48545-89a4-4d86-b0ce-b891069927c3'
//     },
//   },
// ]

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

    <!-- <Tabbar
      :width="480"
      size="large"
      type="rect"
      class="main-bar"
      :menuItems="mainMenuItems"
      :activeIndex="0" /> -->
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
