<template>
  <div
    class="image-container"
    @mousedown="startDrag($event)"
    :style="{ top: `${position.top}px`, right: `${position.right}px` }">
    <slot></slot>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
  initialPosition: {
    type: Object,
    required: true,
  },
  reset: {
    type: Function,
    required: true,
  },
})
const savedPosition = JSON.parse(localStorage.getItem(`draggablePosition_${props.id}`) || '{}')
const position = ref(savedPosition.top !== undefined ? savedPosition : { ...props.initialPosition })

// const position = ref({ ...props.initialPosition })
let currentImage: string | null = null
let startX: number, startY: number

watch(
  () => props.initialPosition,
  (newVal) => {
    position.value = { ...newVal }
  },
)

function startDrag(event: MouseEvent) {
  currentImage = 'alertDiv'
  startX = event.clientX
  startY = event.clientY
  document.addEventListener('mousemove', onDrag)
  document.addEventListener('mouseup', stopDrag)
}

function onDrag(event: MouseEvent) {
  if (!currentImage) return
  const dx = event.clientX - startX
  const dy = event.clientY - startY
  position.value.top += dy
  position.value.right -= dx
  startX = event.clientX
  startY = event.clientY
}

function stopDrag() {
  if (currentImage) {
    localStorage.setItem(`draggablePosition_${props.id}`, JSON.stringify(position.value))
  }
  currentImage = null
  document.removeEventListener('mousemove', onDrag)
  document.removeEventListener('mouseup', stopDrag)
}
</script>

<style scoped>
.image-container {
  position: fixed;
  cursor: grab;
}
</style>
