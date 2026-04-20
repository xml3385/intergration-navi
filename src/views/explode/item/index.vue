<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useEventListener } from '@vueuse/core'
import Panel from './Panel.vue'
import Info from './Info.vue'
import BeReturn from '~icons/home/beReturn'

const idToSrc = {
  '012': '/bigview/explode/Explode_CMJ_GunTong_Left.html',
  '004': '/bigview/explode/Explode_CMJ_GunTong_Right.html',
  '013': '/bigview/explode/Explode_CMJ_ChiLunZu_Left.html',
  '005': '/bigview/explode/Explode_CMJ_ChiLunZu_Right.html',
  '006': '/bigview/explode/Explode_CMJ_Driver_Left.html',
  '015': '/bigview/explode/Explode_CMJ_Driver_Right.html',
}

const router = useRouter()
const route = useRoute()
const isLoading = ref(true)
const currentEquipmentId = ref<string>('')

function back() {
  router.push('/shearer')
}

function handleIframeLoad() {
  isLoading.value = false
}

function handleClose() {
  currentEquipmentId.value = ''
}

useEventListener(window, 'message', (event) => {
  if (event.data.type === 'item-selected') {
    const { id } = event.data.payload
    currentEquipmentId.value = id
  }
})

const itemId = route.params.id

</script>

<template>
  <div class="iframe-wrapper">
    <iframe
      ref="shearerIframe"
      id="explode-iframe"
      :src="`${idToSrc[itemId]}`"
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

    <Panel />
    <Info key="route.params.id" v-if="currentEquipmentId" :equipment-id="currentEquipmentId" @close="handleClose" />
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
