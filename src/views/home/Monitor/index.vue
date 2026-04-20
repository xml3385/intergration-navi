<script lang="ts" setup>
import { ref, nextTick, onBeforeUnmount, watch } from 'vue'
import flvjs from 'flv.js'

const showMonitorDialog = ref(false)
const videoRef = ref<HTMLVideoElement | null>(null)
const flvPlayer = ref<flvjs.Player | null>(null)
const monitorId = ref('')

const streamUrl = 'ws://10.200.206.111:32105/minecc/video_32.live.flv'
const streamUrlMap = {
  SurvCam_000: 'ws://10.200.206.111:32105/minecc/video_39.live.flv',
  SurvCam_001: 'ws://10.200.206.111:32105/minecc/video_38.live.flv',
  SurvCam_002: 'ws://10.200.206.111:32105/minecc/video_47.live.flv',
  SurvCam_003: 'ws://10.200.206.111:32105/minecc/video_46.live.flv',
  SurvCam_004: 'ws://10.200.206.111:32105/minecc/video_37.live.flv',
  SurvCam_005: 'ws://10.200.206.111:32105/minecc/video_42.live.flv',
  SurvCam_006: 'ws://10.200.206.111:32105/minecc/video_47.live.flv',
  SurvCam_007: 'ws://10.200.206.111:32105/minecc/video_46.live.flv',
  SurvCam_008: 'ws://10.200.206.111:32105/minecc/video_43.live.flv',
  SurvCam_009: 'ws://10.200.206.111:32105/minecc/video_46.live.flv',
  SurvCam_010: 'ws://10.200.206.111:32105/minecc/video_46.live.flv',
  SurvCam_011: 'ws://10.200.206.111:32105/minecc/video_37.live.flv',
  SurvCam_012: 'ws://10.200.206.111:32105/minecc/video_37.live.flv',
  SurvCam_013: 'ws://10.200.206.111:32105/minecc/video_32.live.flv',
  SurvCam_014: 'ws://10.200.206.111:32105/minecc/video_34.live.flv',
  SurvCam_015: 'ws://10.200.206.111:32105/minecc/video_35.live.flv',
  SurvCam_016: 'ws://10.200.206.111:32105/minecc/video_36.live.flv',
  SurvCam_017: 'ws://10.200.206.111:32105/minecc/video_33.live.flv',
  SurvCam_018: 'ws://10.200.206.111:32105/minecc/video_32.live.flv',
  SurvCam_019: 'ws://10.200.206.111:32105/minecc/video_33.live.flv',
  SurvCam_020: 'ws://10.200.206.111:32105/minecc/video_32.live.flv',
}

function showDialog(id: string) {
  monitorId.value = id
  showMonitorDialog.value = true
  // 当对话框打开时初始化播放器
  nextTick(() => {
    initializePlayer()
  })
}

function closeDialog() {
  showMonitorDialog.value = false
  destroyPlayer()
}

function initializePlayer() {
  if (flvjs.isSupported() && videoRef.value) {
    flvPlayer.value = flvjs.createPlayer({
      type: 'flv',
      url: streamUrlMap[monitorId.value] ?? streamUrl,
      isLive: true,
    })
    flvPlayer.value.attachMediaElement(videoRef.value)
    flvPlayer.value.load()
    flvPlayer.value.play()
  }
}

function destroyPlayer() {
  if (flvPlayer.value) {
    flvPlayer.value.pause()
    flvPlayer.value.unload()
    flvPlayer.value.detachMediaElement()
    flvPlayer.value.destroy()
    flvPlayer.value = null
  }
}

// 监听对话框关闭事件
watch(showMonitorDialog, (newVal) => {
  if (!newVal) {
    destroyPlayer()
  }
})

onBeforeUnmount(() => {
  destroyPlayer()
})

defineExpose({
  showDialog,
  closeDialog,
})
</script>

<template>
  <el-dialog
    v-model="showMonitorDialog"
    title="实时监控"
    :destroy-on-close="true"
    @closed="destroyPlayer">
    <video ref="videoRef" muted autoplay controls style="width: 100%; border-radius: 10px" />
  </el-dialog>
</template>
