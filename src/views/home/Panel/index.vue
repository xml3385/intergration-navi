<script lang="ts" setup>
import { ref } from 'vue'
import { usePosition } from '@/store/usePosition'

interface PanelState {
  isDragging: boolean
  startX: number
  startY: number
  startPositionX: number
  startPositionY: number
}

// 状态管理
const positionStore = usePosition()
const showCoalFlow = ref(true)
const showWindFlow = ref(true)
const showSurvCam = ref(true)

// 拖拽状态
const dragState = ref<PanelState>({
  isDragging: false,
  startX: 0,
  startY: 0,
  startPositionX: 0,
  startPositionY: 0,
})

// Unity通信相关
const sendMessageToUnity = (type: 'ShowCoalFlow' | 'ShowWindFlow' | 'ShowSurvCam', payload: string) => {
  const iframe = document.getElementById('u3d-iframe')
  if (iframe) {
    iframe.contentWindow?.postMessage(
      {
        type,
        payload,
      },
      '*',
    )
  }
}

// 功能切换处理
const handleToggle = (type: 'coal' | 'wind' | 'surv') => {
  if (type === 'coal') {
    showCoalFlow.value = !showCoalFlow.value
    sendMessageToUnity('ShowCoalFlow', showCoalFlow.value.toString())
  } else if (type === 'wind') {
    showWindFlow.value = !showWindFlow.value
    sendMessageToUnity('ShowWindFlow', showWindFlow.value.toString())
  } else {
    showSurvCam.value = !showSurvCam.value
    sendMessageToUnity('ShowSurvCam', showSurvCam.value.toString())
  }
}

// 拖拽相关方法
const startDrag = (clientX: number, clientY: number) => {
  dragState.value = {
    isDragging: true,
    startX: clientX,
    startY: clientY,
    startPositionX: Number(positionStore.panelPosition.x) || 60,
    startPositionY: Number(positionStore.panelPosition.y) || 10,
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

  // 限制拖拽范围
  newX = Math.max(0, Math.min(newX, 100))
  newY = Math.max(0, Math.min(newY, 100))

  positionStore.setPanelPosition({
    x: Number(newX),
    y: Number(newY),
  })
}

const endDrag = () => {
  dragState.value.isDragging = false
  document.removeEventListener('mousemove', handleMouseMove)
  document.removeEventListener('mouseup', endDrag)
  document.removeEventListener('touchmove', handleTouchMove)
  document.removeEventListener('touchend', endDrag)
}

// 事件处理器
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
      left: `${positionStore.panelPosition.x}%`,
      top: `${positionStore.panelPosition.y}%`,
    }">
    <div class="panel-header" @mousedown="handleMouseDown" @touchstart="handleTouchStart">
      操作面板
    </div>
    <div class="panel-content">
      <el-button @click="handleToggle('coal')">
        {{ showCoalFlow ? '隐藏' : '显示' }}煤流
      </el-button>
      <el-button @click="handleToggle('wind')">
        {{ showWindFlow ? '隐藏' : '显示' }}风流
      </el-button>
      <el-button @click="handleToggle('surv')">
        {{ showSurvCam ? '隐藏' : '显示' }}监控
      </el-button>
    </div>
  </div>
</template>

<style lang="less" scoped>
.panel {
  position: absolute;
  width: 330px;
  border-radius: 8px;
  background: rgba(25, 25, 25, 0.5);
  backdrop-filter: blur(5px);
  pointer-events: auto;

  .panel-header {
    height: 40px;
    line-height: 40px;
    text-align: center;
    font-size: 18px;
    font-weight: 600;
    color: #fff;
    cursor: move;
    user-select: none;
  }

  .panel-content {
    padding: 10px;
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }
}
</style>
