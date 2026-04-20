<script lang="ts" setup>
import { useChartStatus, useShowLeftPart } from '@/store/useChartStatus'
import { Setting, Delete } from '@element-plus/icons-vue'
import { ref, computed } from 'vue'
import { useWindowSize } from '@vueuse/core'

const props = defineProps<{
  title: string
  chartName: string
}>()

const showIcon = ref(false)
const chartStatusStore = useChartStatus()
const showLeftPartStore = useShowLeftPart()
const { width, height } = useWindowSize()

// 拖动相关状态
let isDragging = false
let startX = 0
let startY = 0
let startPositionX = 0
let startPositionY = 0
let rafId: number | null = null

// 获取当前图表信息
const currentChart = computed(() => 
  chartStatusStore.echartsList.find(item => item.chartName === props.chartName)
)

// 鼠标事件处理
const handleMouseDown = (e: MouseEvent) => {
  if ((e.target as HTMLElement).closest('.chart-wrapper-header-right') || 
      (e.target as HTMLElement).closest('.chart-wrapper-content')) {
    return
  }
  
  startDrag(e.clientX, e.clientY)
}

const handleTouchStart = (e: TouchEvent) => {
  if ((e.target as HTMLElement).closest('.chart-wrapper-header-right') || 
      (e.target as HTMLElement).closest('.chart-wrapper-content')) {
    return
  }

  e.preventDefault()
  const touch = e.touches[0]
  startDrag(touch.clientX, touch.clientY)
}

// 统一的拖拽开始处理
const startDrag = (clientX: number, clientY: number) => {
  if (!currentChart.value) return
  
  isDragging = true
  startX = clientX
  startY = clientY
  startPositionX = currentChart.value.x
  startPositionY = currentChart.value.y

  document.addEventListener('mousemove', handleMouseMove)
  document.addEventListener('mouseup', handleMouseUp)
  document.addEventListener('touchmove', handleTouchMove, { passive: false })
  document.addEventListener('touchend', handleTouchEnd)
  
  // 添加全局样式
  document.body.style.cursor = 'move'
  document.body.style.userSelect = 'none'
}

// 处理移动
const handleMouseMove = (e: MouseEvent) => {
  if (!isDragging) return
  updateDragPosition(e.clientX, e.clientY)
}

const handleTouchMove = (e: TouchEvent) => {
  if (!isDragging) return
  e.preventDefault()
  const touch = e.touches[0]
  updateDragPosition(touch.clientX, touch.clientY)
}

// 统一的位置更新逻辑
const updateDragPosition = (clientX: number, clientY: number) => {
  if (rafId) {
    cancelAnimationFrame(rafId)
  }
  
  rafId = requestAnimationFrame(() => {
    if (!isDragging || !currentChart.value) return

    const containerWidth = width.value
    const containerHeight = height.value
    const effectiveWidth = showLeftPartStore.showLeftPart ? containerWidth - 200 : containerWidth

    // 计算位移
    const deltaX = clientX - startX
    const deltaY = clientY - startY

    // 计算新位置（百分比）
    let newX = startPositionX + (deltaX / effectiveWidth) * 100
    let newY = startPositionY + (deltaY / containerHeight) * 100

    // 边界限制
    newX = Math.max(0, Math.min(100, newX))
    newY = Math.max(0, Math.min(100, newY))

    // 计算右侧定位
    const rightSpace = containerWidth - newX - 300 // 使用固定宽度 300px
    const useRightPosition = newX > 50

    // 更新状态
    const chartIndex = chartStatusStore.echartsList.findIndex(
      item => item.chartName === props.chartName
    )

    if (chartIndex !== -1) {
      chartStatusStore.echartsList[chartIndex] = {
        ...chartStatusStore.echartsList[chartIndex],
        x: Math.round(newX * 100) / 100,
        y: Math.round(newY * 100) / 100,
        rx: Math.round(rightSpace * 100) / 100,
        useRightPosition
      }
    }
  })
}

// 结束拖拽
const handleMouseUp = () => {
  endDrag()
}

const handleTouchEnd = () => {
  endDrag()
}

const endDrag = () => {
  isDragging = false
  if (rafId) {
    cancelAnimationFrame(rafId)
    rafId = null
  }

  document.removeEventListener('mousemove', handleMouseMove)
  document.removeEventListener('mouseup', handleMouseUp)
  document.removeEventListener('touchmove', handleTouchMove)
  document.removeEventListener('touchend', handleTouchEnd)

  // 恢复全局样式
  document.body.style.cursor = ''
  document.body.style.userSelect = ''
}
</script>

<template>
  <div
    class="chart-wrapper"
    @mousedown="handleMouseDown"
    @touchstart="handleTouchStart"
    :style="{
      cursor: isDragging ? 'move' : 'grab'
    }">
    <div class="chart-wrapper-header" @mouseenter="showIcon = true" @mouseleave="showIcon = false">
      <div class="chart-wrapper-header-title">{{ title }}</div>
      <div class="chart-wrapper-header-right" v-show="showIcon">
        <el-icon
          :size="16"
          class="cursor-pointer setting-icon mr-12px"
          @click="showLeftPartStore.setLeftPart(true)">
          <Setting />
        </el-icon>
        <el-icon
          :size="16"
          class="cursor-pointer setting-icon"
          @click="chartStatusStore.deleteEchartsList(chartName)">
          <Delete />
        </el-icon>
      </div>
    </div>
    <div class="chart-wrapper-content">
      <slot></slot>
    </div>
  </div>
</template>

<style lang="less" scoped>
.chart-wrapper {
  background-color: rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(3px);
  border-radius: 8px;
  padding: 0 8px;
  pointer-events: auto;
  user-select: none;
  will-change: transform;
  transition: transform 0.05s ease-out;

  &:hover {
    background-color: rgba(0, 0, 0, 0.25);
  }

  .chart-wrapper-header {
    height: 32px;
    position: relative;

    .chart-wrapper-header-title {
      color: #fff;
      font-size: 14px;
      line-height: 32px;
    }

    .chart-wrapper-header-right {
      position: absolute;
      right: 0;
      top: 8px;
      color: #fff;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;

      :deep(.el-switch) {
        --el-switch-on-color: #409eff;
        --el-switch-off-color: #666;
        transform: scale(0.8);
        margin-right: 8px;
      }
    }
  }
}
</style> 