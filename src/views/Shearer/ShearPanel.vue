<script lang="ts" setup>
import { ref } from 'vue'
import { useEventListener } from '@vueuse/core'

interface PanelState {
  isDragging: boolean
  startX: number
  startY: number
  startPositionX: number
  startPositionY: number
}

// Panel position and state
const position = ref({ x: 50, y: 80 })
const isExploded = ref(false)

// Drag state
const dragState = ref<PanelState>({
  isDragging: false,
  startX: 0,
  startY: 0,
  startPositionX: 0,
  startPositionY: 0,
})

// Unity communication
const sendMessageToUnity = (isExplode: boolean) => {
  const iframe = document.getElementById('shearer-iframe') as HTMLIFrameElement
  if (iframe?.contentWindow) {
    iframe.contentWindow.postMessage(
      {
        type: 'explode',
        payload: isExplode.toString(),
      },
      '*',
    )
  }
}

// Toggle explosion view with 2.5s cooldown
const handleToggle = () => {
  isExploded.value = !isExploded.value
  sendMessageToUnity(isExploded.value)
}

useEventListener(window, 'message', (event) => {
  if (event.data.source === 'HongHuang') {
    console.log('HongHuang', event.data)
    if (event.data.type === 'explode') {
      isExploded.value = true
      sendMessageToUnity(true)
    } else if (event.data.type === 'collapse') {
      isExploded.value = false
      sendMessageToUnity(false)
    }
  }
})

// Drag related methods
const startDrag = (clientX: number, clientY: number) => {
  dragState.value = {
    isDragging: true,
    startX: clientX,
    startY: clientY,
    startPositionX: position.value.x,
    startPositionY: position.value.y,
  }

  document.addEventListener('mousemove', handleMouseMove)
  document.addEventListener('mouseup', endDrag)
  document.addEventListener('touchmove', handleTouchMove)
  document.addEventListener('touchend', endDrag)
}

const moveAt = (clientX: number, clientY: number) => {
  const { startX, startY, startPositionX, startPositionY } = dragState.value
  const deltaX = clientX - startX
  const deltaY = clientY - startY

  const containerWidth = document.documentElement.clientWidth
  const containerHeight = document.documentElement.clientHeight

  let newX = startPositionX + (deltaX / containerWidth) * 100
  let newY = startPositionY + (deltaY / containerHeight) * 100

  // Limit drag range
  newX = Math.max(0, Math.min(newX, 100))
  newY = Math.max(0, Math.min(newY, 100))

  position.value = { x: newX, y: newY }
}

const endDrag = () => {
  dragState.value.isDragging = false
  document.removeEventListener('mousemove', handleMouseMove)
  document.removeEventListener('mouseup', endDrag)
  document.removeEventListener('touchmove', handleTouchMove)
  document.removeEventListener('touchend', endDrag)
}

// Event handlers
const handleMouseDown = (e: MouseEvent) => {
  e.preventDefault()
  startDrag(e.clientX, e.clientY)
}

const handleMouseMove = (e: MouseEvent) => {
  if (!dragState.value.isDragging) return
  moveAt(e.clientX, e.clientY)
}

const handleTouchStart = (e: TouchEvent) => {
  e.preventDefault()
  const touch = e.touches[0]
  startDrag(touch.clientX, touch.clientY)
}

const handleTouchMove = (e: TouchEvent) => {
  if (!dragState.value.isDragging) return
  const touch = e.touches[0]
  moveAt(touch.clientX, touch.clientY)
}
</script>

<template>
  <div
    class="panel"
    :style="{
      left: `${position.x}%`,
      top: `${position.y}%`,
    }">
    <div class="panel-header" @mousedown="handleMouseDown" @touchstart="handleTouchStart">
      <span class="title">操作面板</span>
      <div class="drag-handle">
        <div class="dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
    <div class="panel-content">
      <el-button 
        :class="{ active: isExploded }" 
        @click="handleToggle">
        <span class="button-text">{{ isExploded ? '收起' : '展开' }}</span>
      </el-button>
    </div>
  </div>
</template>

<style lang="less" scoped>
.panel {
  position: absolute;
  width: 180px;
  border-radius: 12px;
  background: rgba(28, 28, 35, 0.85);
  backdrop-filter: blur(8px);
  pointer-events: auto;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: transform 0.2s ease;

  .panel-header {
    height: 42px;
    padding: 0 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    cursor: move;
    user-select: none;

    .title {
      font-size: 15px;
      font-weight: 500;
      color: rgba(255, 255, 255, 0.9);
    }

    .drag-handle {
      .dots {
        display: flex;
        gap: 3px;

        span {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.3);
        }
      }
    }
  }

  .panel-content {
    padding: 12px;
    display: flex;
    justify-content: center;

    :deep(.el-button) {
      width: 100%;
      height: 36px;
      border-radius: 8px;
      transition: all 0.3s ease;

      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      .button-text {
        font-size: 14px;
        font-weight: 500;
      }
    }
  }
}
</style>
