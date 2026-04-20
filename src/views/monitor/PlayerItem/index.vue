<script lang="ts" setup>
import { ref, computed, onMounted, watchEffect } from 'vue'
import VedioOff from '~icons/home/vedio-off'
import SelfEdit from '~icons/home/self-edit'
import MaxScreen from '~icons/home/max-screen'
import VedioOn from '~icons/home/vedio-on'
import LivePlayer from '@liveqing/liveplayer-v3'
import { useElementSize } from '@vueuse/core'

const props = defineProps<{
  nodeProps: any
  showFullScreen: boolean
}>()
const emit = defineEmits(['full-screen', 'snap'])

const vedioWrapper = ref()
const { width, height } = useElementSize(vedioWrapper)
const livePlayerWidth = computed(() => {
  return width.value > 1.77 * height.value ? 1.77 * height.value : width.value
})
const monitorId = computed(() => {
  return props.nodeProps?.monitorWebRTCUrl.split('_').pop()
})
const vedioUrl = computed(() => {
  return props.nodeProps?.cameraInfoVos?.[0]?.convertWsUrl
  return 'ws://' + location.host + props.nodeProps.monitorPath
})
</script>

<template>
  <div class="no-vedio">
    <div v-if="!nodeProps" class="no-vedio-wrapper">
      <el-icon size="48" color="#343434">
        <VedioOff />
      </el-icon>
    </div>
    <div class="vedio-wrapper" ref="vedioWrapper" v-else>
      <LivePlayer
        :style="{ width: livePlayerWidth + 'px' }"
        class="live-player"
        :video-url="vedioUrl" />
    </div>

    <div class="no-vedio-bottom">
      <div v-if="!nodeProps">
        <el-icon class="" size="16" color="#222">
          <VedioOff />
        </el-icon>
        <span class="text">监控未配置</span>
      </div>
      <div v-else>
        <el-icon class="" size="16" color="#222">
          <VedioOn />
        </el-icon>
        <span class="text">{{ nodeProps?.modelInfo?.monitor }}</span>
      </div>

      <div class="icon-wrapper">
        <el-icon
          @click="emit('snap', { monitorId: monitorId, nodeProps })"
          v-if="!!nodeProps"
          class="cursor-pointer mr-12px"
          size="16"
          color="#222">
          <SelfEdit />
        </el-icon>
        <el-icon
          @click="emit('full-screen', nodeProps.key)"
          v-if="showFullScreen && !!nodeProps"
          class="cursor-pointer"
          size="16"
          color="#222">
          <MaxScreen />
        </el-icon>
      </div>
    </div>
  </div>
</template>

<style lang="less" scoped>
.no-vedio {
  padding: 16px 16px 16px 16px;
  background-color: rgba(18, 18, 18, 0.5);
  border-radius: 8px;

  .no-vedio-wrapper {
    display: flex;
    justify-content: center;
    align-items: center;
    height: calc(100% - 32px);
    background-color: #343434;
    border-radius: 12px;
    border: 0.5px solid #fff;
  }

  .vedio-wrapper {
    // overflow: hidden;
    height: calc(100% - 32px);
    border-radius: 12px;
    border: 0.5px solid #fff;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .no-vedio-bottom {
    height: 32px;
    padding: 12px 0 0 12px;
    position: relative;
    background-color: transparent;
    .text {
      font-size: 14px;
      margin-left: 8px;
      vertical-align: top;
    }
    .icon-wrapper {
      background-color: transparent;
      position: absolute;
      top: 12px;
      right: 8px;
    }
  }
}
</style>
