import { ref, onUnmounted } from 'vue'

export interface Position {
  x: number
  y: number
}

export interface Size {
  width: number
  height: number
}

export interface ChartSettings {
  position: Position
  size: Size
}

export function useDraggableResizable(
  storageKey: string,
  initialPosition: Position = { x: 50, y: 550 },
  initialSize: Size = { width: 400, height: 300 },
  minSize: Size = { width: 1100, height: 400 }
) {
  const chartPosition = ref<Position>({ ...initialPosition })
  const chartSize = ref<Size>({ ...initialSize })
  const isDragging = ref(false)
  const isResizing = ref(false)
  const dragStart = ref<Position>({ x: 0, y: 0 })
  const resizeStart = ref<Position & Size>({ x: 0, y: 0, width: 0, height: 0 })

  // 保存设置到localStorage
  function saveSettings() {
    const settings: ChartSettings = {
      position: chartPosition.value,
      size: chartSize.value,
    }
    try {
      localStorage.setItem(storageKey, JSON.stringify(settings))
    } catch (error) {
      console.warn('Failed to save chart settings:', error)
    }
  }

  // 从localStorage加载设置
  function loadSettings() {
    try {
      const saved = localStorage.getItem(storageKey)
      if (saved) {
        const settings: ChartSettings = JSON.parse(saved)
        if (settings.position) {
          chartPosition.value = settings.position
        }
        if (settings.size) {
          chartSize.value = settings.size
        }
      }
    } catch (error) {
      console.warn('Failed to load chart settings from localStorage:', error)
    }
  }

  // 拖拽功能
  function startDrag(event: MouseEvent) {
    isDragging.value = true
    dragStart.value = {
      x: event.clientX - chartPosition.value.x,
      y: event.clientY - chartPosition.value.y,
    }
    document.addEventListener('mousemove', handleDrag)
    document.addEventListener('mouseup', stopDrag)
    event.preventDefault()
  }

  function handleDrag(event: MouseEvent) {
    if (!isDragging.value) return

    const newX = event.clientX - dragStart.value.x
    const newY = event.clientY - dragStart.value.y

    // 限制在视窗范围内
    const maxX = window.innerWidth - chartSize.value.width
    const maxY = window.innerHeight - chartSize.value.height

    chartPosition.value = {
      x: Math.max(0, Math.min(newX, maxX)),
      y: Math.max(0, Math.min(newY, maxY)),
    }
  }

  function stopDrag() {
    isDragging.value = false
    document.removeEventListener('mousemove', handleDrag)
    document.removeEventListener('mouseup', stopDrag)
    saveSettings()
  }

  // 调整大小功能
  function startResize(event: MouseEvent) {
    isResizing.value = true
    resizeStart.value = {
      x: event.clientX,
      y: event.clientY,
      width: chartSize.value.width,
      height: chartSize.value.height,
    }
    document.addEventListener('mousemove', handleResize)
    document.addEventListener('mouseup', stopResize)
    event.preventDefault()
    event.stopPropagation()
  }

  function handleResize(event: MouseEvent) {
    if (!isResizing.value) return

    const deltaX = event.clientX - resizeStart.value.x
    const deltaY = event.clientY - resizeStart.value.y

    const newWidth = Math.max(minSize.width, resizeStart.value.width + deltaX)
    const newHeight = Math.max(minSize.height, resizeStart.value.height + deltaY)

    chartSize.value = {
      width: newWidth,
      height: newHeight,
    }
  }

  function stopResize() {
    isResizing.value = false
    document.removeEventListener('mousemove', handleResize)
    document.removeEventListener('mouseup', stopResize)
    saveSettings()
  }

  // 清理事件监听器
  onUnmounted(() => {
    document.removeEventListener('mousemove', handleDrag)
    document.removeEventListener('mouseup', stopDrag)
    document.removeEventListener('mousemove', handleResize)
    document.removeEventListener('mouseup', stopResize)
  })

  return {
    chartPosition,
    chartSize,
    isDragging,
    isResizing,
    startDrag,
    startResize,
    loadSettings,
    saveSettings,
  }
}

