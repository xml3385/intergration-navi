<script lang="ts" setup>
import { ref, h } from 'vue'
import { useRouter } from 'vue-router'
import Tabbar from '@/views/enterprise/Tabbar/index.vue'
import Gis from '@/assets/images/gis.png'
import Home from '~icons/home/home'

const router = useRouter()
const isLoading = ref(true)

function back() {
  router.push('/home')
}

function handleIframeLoad() {
  isLoading.value = false
}

const mainMenuItems = [
  {
    component: h('span', {}, '生产调度'),
    onClick: () => {
      router.push('/gis')
    },
  },
  {
    component: h('span', {}, '生产控制'),
    onClick: () => {
      router.push('/xixuan')
    },
  },
]

const src = ref('http://10.200.206.216:30661/#/')
const protocol = window.location.protocol
src.value =
  protocol === 'https:' ? 'https://minepilot.cn:30110/gis/' : 'http://minepilot.cn:30114/gis/'
</script>

<template>
  <div class="gis">
    <iframe
      ref="shearerIframe"
      id="shearer-iframe"
      :src="src"
      width="100%"
      frameborder="0"
      @load="handleIframeLoad"
      height="100%"></iframe>

    <el-button @click="back" class="back-button" circle type="primary">
      <el-icon :size="16" :color="'#fff'"><Home /></el-icon>
    </el-button>

    <!-- <Tabbar
      :width="280"
      size="large"
      type="rect"
      class="main-bar"
      :menuItems="mainMenuItems"
      :activeIndex="0" /> -->
  </div>
</template>

<style lang="less" scoped>
.gis {
  height: 100%;
  position: relative;
  background: #28282a;
  overflow-x: scroll;
  overflow-y: hidden;

  .gis-iframe {
    box-sizing: border-box;
    height: 100%;
    border: none;
  }

  .main-bar {
    position: fixed;
    left: 50%;
    transform: translateX(-50%);
    z-index: 10;
    bottom: 14px;
  }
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
