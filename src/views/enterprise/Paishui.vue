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
    title: '主页',
    url: getEditorPreviewUrl('a018348106268ff3a417aa708d969a92'),
  },
  {
    title: '中央水泵房',
    url: getEditorPreviewUrl('817fbec4-b631-4adb-95db-0fef726187fc'),
  },
  {
    title: '三采区水泵房',
    url: getEditorPreviewUrl('49c66dd3-01bc-4d00-a6a7-917c27882e49'),
  },
  {
    title: '三采区排沙泵',
    url: getEditorPreviewUrl('a08a3a39-082b-45ad-9747-3796e2d57d69'),
  },
  {
    title: '循环供水泵房',
    url: getEditorPreviewUrl('32ddc99d-ab6f-4f1f-a835-93ae972ac05e'),
  },
]
const src = ref(pageConfigs[0].url)
watchEffect(() => {
  const index = parseInt(route.params.index as string) || 0
  src.value = index >= 0 && index < pageConfigs.length 
    ? pageConfigs[index].url 
    : pageConfigs[0].url
})

const mainMenuItems = pageConfigs.map((config, index) => ({
  component: h('span', {}, config.title),
  onClick: () => {
    router.push(`/enterprise/paishui/${index}`)
  }
}))
// const src = ref(
//   'http://10.200.206.111:30651/preview?r=1758109275175&id=83e5bf6d-0cad-4618-b14a-d401f429dbac',
// )
// const mainMenuItems = [
//   {
//     component: h('span', {}, '主页'),
//     onClick: () => {
//       src.value =
//         'http://10.200.206.111:30651/preview?r=1758109275175&id=83e5bf6d-0cad-4618-b14a-d401f429dbac'
//     },
//   },
//   {
//     component: h('span', {}, '中央水泵房'),
//     onClick: () => {
//       src.value =
//         'http://10.200.206.111:30651/preview?r=1756345475018&id=817fbec4-b631-4adb-95db-0fef726187fc'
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
//         'http://10.200.206.111:30651/preview?r=1749808243246&id=32ddc99d-ab6f-4f1f-a835-93ae972ac05e'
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

    <Tabbar :width="480" size="large" type="rect" :menuItems="mainMenuItems" 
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
