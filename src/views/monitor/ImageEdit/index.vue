<script lang="ts" setup>
import { computed, onMounted, reactive, ref, watch, watchEffect } from 'vue'
import VedioOn from '~icons/home/vedio-on'
import { Close } from '@element-plus/icons-vue'
import { renderImg2Canvas, calcImagePos } from './helper'
import { useElementBounding, useMouse } from '@vueuse/core'

const props = defineProps<{
  nodeProps: any
  imageUrl: string
  showImage: boolean
}>()
const emit = defineEmits(['close'])

const imageDom = ref()
const imageCanvas = ref()
const drawCanvas = ref()
const canvasWrapper = ref()
const { width, height, left, top } = useElementBounding(canvasWrapper)
const { x, y } = useMouse()
const isDrawing = ref(false)
const dx = ref()
const dy = ref()
const startX = ref()
const startY = ref()
const endX = computed(() => {
  return x.value - left.value
})
const endY = computed(() => {
  return y.value - top.value
})

watchEffect(async () => {
  if (!imageCanvas.value) return
  const [a, b] = await renderImg2Canvas(
    imageCanvas.value,
    props.imageUrl,
    width.value,
    height.value,
  )
  dx.value = a
  dy.value = b
})

function onMouseDown() {
  startX.value = x.value - left.value
  startY.value = y.value - top.value
  isDrawing.value = true
}

function onMouseMove() {
  if (!isDrawing.value) return
  const ctx = drawCanvas.value.getContext('2d')
  ctx.clearRect(0, 0, width.value, height.value)
  drawRect(ctx)
}

function drawRect(ctx) {
  ctx.beginPath()
  ctx.strokeStyle = 'red'
  ctx.lineWidth = 4
  ctx.rect(startX.value, startY.value, endX.value - startX.value, endY.value - startY.value)
  ctx.stroke()
}

function onMouseUp() {
  isDrawing.value = false
  const ctx = drawCanvas.value.getContext('2d')
  ctx.clearRect(0, 0, width.value, height.value)
  const ctx2 = imageCanvas.value.getContext('2d')
  drawRect(ctx2)
}

onMounted(() => {
  drawCanvas.value.addEventListener('mousedown', onMouseDown)
  drawCanvas.value.addEventListener('mousemove', onMouseMove)
  drawCanvas.value.addEventListener('mouseup', onMouseUp)
})

const topImage = ref(0)
const leftImage = ref(0)
const imageWidth = ref(0)

watch([width, height, imageDom], () => {
  const [a, b, c] = calcImagePos(width.value, height.value, imageDom.value)
  topImage.value = a
  leftImage.value = b
  imageWidth.value = c
})

onMounted(() => {
  if (imageDom.value) {
    imageDom.value.onload = () => {
      const [a, b, c] = calcImagePos(width.value, height.value, imageDom.value)
      topImage.value = a
      leftImage.value = b
      imageWidth.value = c
    }
  }
})
</script>

<template>
  <div class="image-edit">
    <div class="topbar">
      <el-icon @click="emit('close')" size="24" class="cursor-pointer close-icon">
        <Close />
      </el-icon>
    </div>
    <div class="image-edit-canvas-wrapper" ref="canvasWrapper">
      <img
        ref="imageDom"
        :src="`http://10.5.1.200:30010` + imageUrl"
        :style="{ left: leftImage + 'px', top: topImage + 'px', width: imageWidth + 'px' }"
        class="test-image"
        width="" />
      <canvas class="canvas image-canvas" ref="imageCanvas" :width="width" :height="height"></canvas>
      <canvas class="canvas draw-canvas" ref="drawCanvas" :width="width" :height="height"></canvas>
    </div>
    <div class="image-edit-bottom">
      <div>
        <el-icon class="" size="16" color="#222">
          <VedioOn />
        </el-icon>
        <span class="text">{{ nodeProps?.modelInfo?.monitor }}</span>
      </div>
      <div class="icon-wrapper"></div>
    </div>
  </div>
</template>

<style lang="less" scoped>
.image-edit {
  padding: 16px 16px 16px 16px;
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: 8px;
  .topbar {
    height: 48px;
    .close-icon {
      position: absolute;
      top: 16px;
      right: 24px;
    }
  }

  .image-edit-canvas-wrapper {
    position: relative;
    height: calc(100% - 80px);
    .canvas {
      position: absolute;
    }

    .test-image {
      position: absolute;
    }

    .image-canvas {
      z-index: 10;
    }
    .draw-canvas {
      z-index: 20;
    }
  }

  .image-edit-bottom {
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
