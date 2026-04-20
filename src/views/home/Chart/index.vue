<script lang="ts" setup>
import { inject, ref, onMounted, onBeforeUnmount, watch, computed } from 'vue'
import PeopleInfo from './PeopleInfo.vue'
import ProductData from './ProductData.vue'
import CoalAnalysis from './CoalAnalysis.vue'
import PeopleArea from './PeopleArea.vue'
import RiskSum from './RiskSum.vue'
import CoalStorage from './CoalStorage.vue'
import CenterData from './components/CenterData.vue'
import AddChartPanel from './components/AddChartPanel.vue'
import { useShowLeftPart, useChartStatus } from '@/store/useChartStatus'
import { throttle } from 'lodash'
import { GridItem, GridLayout } from 'grid-layout-plus'
import { getGridStyle } from './utils/grid'
import { Close } from '@element-plus/icons-vue'

// 自组适应布局相关

// 将组件引用放入映射，供 <component :is="..."/> 动态使用
const componentsMap: Record<string, any> = {
  PeopleInfo,
  ProductData,
  CoalAnalysis,
  PeopleArea,
  RiskSum,
  CoalStorage,
}

const showAllChartStore = useShowLeftPart()
const chartStatusStore = useChartStatus()
const is16_9 = inject('is16_9', ref(false))
const isSmall = inject('isSmall', ref(false))

const LAYOUT_CONFIG = {
  '16_9': { colNum: 1, rowNum: 3, margin: 16 },
  '32_9': { colNum: 2, rowNum: 2, margin: 32 },
}

const currentConfig = computed(() => (is16_9.value ? LAYOUT_CONFIG['16_9'] : LAYOUT_CONFIG['32_9']))

const leftLayout = computed({
  get: () => {
    return is16_9.value
      ? chartStatusStore.layoutConfig.left_16_9
      : chartStatusStore.layoutConfig.left_32_9
  },
  set: (val) => {
    if (is16_9.value) {
      chartStatusStore.layoutConfig.left_16_9 = val
    } else {
      chartStatusStore.layoutConfig.left_32_9 = val
    }
  },
})

const leftContainer = ref<HTMLElement | null>(null)
const leftLayoutContainer = ref<InstanceType<typeof GridLayout> | null>(null)
const leftRange = ref({ x: 0, y: 0, width: 0, height: 0, top: 0, left: 0 })

const rightLayout = computed({
  get: () => {
    return is16_9.value
      ? chartStatusStore.layoutConfig.right_16_9
      : chartStatusStore.layoutConfig.right_32_9
  },
  set: (val) => {
    if (is16_9.value) {
      chartStatusStore.layoutConfig.right_16_9 = val
    } else {
      chartStatusStore.layoutConfig.right_32_9 = val
    }
  },
})
const rightContainer = ref<HTMLElement | null>(null)
const rightLayoutContainer = ref<InstanceType<typeof GridLayout> | null>(null)
const rightRange = ref({ x: 0, y: 0, width: 0, height: 0, top: 0, left: 0 })

// 添加拖拽中监听事件，记录鼠标位置
const mousePosition = { x: 0, y: 0 }
const syncMousePosition = (event: DragEvent | MouseEvent) => {
  mousePosition.x = event.clientX
  mousePosition.y = event.clientY
}

// 计算左右两侧抽屉的位置范围
const calRange = () => {
  if (leftContainer.value) {
    const rect = leftContainer.value.getBoundingClientRect()
    leftRange.value = {
      x: rect.x,
      y: rect.y,
      width: rect.width,
      height: rect.height,
      top: rect.top,
      left: rect.left,
    }
  }
  if (rightContainer.value) {
    const rect = rightContainer.value.getBoundingClientRect()
    rightRange.value = {
      x: rect.x,
      y: rect.y,
      width: rect.width,
      height: rect.height,
      top: rect.top,
      left: rect.left,
    }
  }
}

const isAdded = (name: string) => {
  const inLeft = leftLayout.value.some((item) => item.i === name)
  const inRight = rightLayout.value.some((item) => item.i === name)
  return inLeft || inRight
}

function removeChart(id: string) {
  // Remove from left
  const leftIndex = leftLayout.value.findIndex((item) => item.i === id)
  if (leftIndex > -1) {
    leftLayout.value.splice(leftIndex, 1)
    return
  }
  // Remove from right
  const rightIndex = rightLayout.value.findIndex((item) => item.i === id)
  if (rightIndex > -1) {
    rightLayout.value.splice(rightIndex, 1)
  }
}

// Drag and Drop Logic
const dropId = 'drop-placeholder'
let currentDragItem: any = null

const onDragStart = (comp: any) => {
  currentDragItem = comp
}

const onDrag = throttle((e: DragEvent) => {
  // Check Left
  handleDragOver(leftContainer.value, leftLayoutContainer.value, leftLayout)
  // Check Right
  handleDragOver(rightContainer.value, rightLayoutContainer.value, rightLayout)
}, 16)

const handleDragOver = (
  container: HTMLElement | null,
  layoutInstance: any,
  layoutList: any,
) => {
  if (!container || !layoutInstance || !currentDragItem) return

  const rect = container.getBoundingClientRect()
  const inside =
    mousePosition.x >= rect.left &&
    mousePosition.x <= rect.right &&
    mousePosition.y >= rect.top &&
    mousePosition.y <= rect.bottom

  if (inside) {
    // Add drop placeholder if not present
    if (!layoutList.value.find((item: any) => item.i === dropId)) {
      layoutList.value.push({
        x: (layoutList.value.length * 2) % (currentConfig.value.colNum || 12),
        y: layoutList.value.length,
        w: currentDragItem.w,
        h: currentDragItem.h,
        i: dropId
      })
    }

    const item = layoutInstance.getItem(dropId)
    if (item) {
      try {
        item.wrapper.style.display = 'none'
      } catch (e) {}

      const x = mousePosition.x - rect.left
      const y = mousePosition.y - rect.top
      
      Object.assign(item.state, {
        top: y,
        left: x,
      })
      
      const newPos = item.calcXY(y, x)

      layoutInstance.dragEvent('dragstart', dropId, newPos.x, newPos.y, currentDragItem.h, currentDragItem.w)
    }
  } else {
    // Remove placeholder if present
    const index = layoutList.value.findIndex((item: any) => item.i === dropId)
    if (index !== -1) {
      layoutInstance.dragEvent('dragend', dropId, 0, 0, currentDragItem.h, currentDragItem.w)
      layoutList.value.splice(index, 1)
    }
  }
}

const onDragEnd = (e: DragEvent) => {
  finishDrop(leftContainer.value, leftLayoutContainer.value, leftLayout)
  finishDrop(rightContainer.value, rightLayoutContainer.value, rightLayout)
  currentDragItem = null
}

const finishDrop = (container: HTMLElement | null, layoutInstance: any, layoutList: any) => {
  if (!container || !layoutInstance || !currentDragItem) return

  const rect = container.getBoundingClientRect()
  const inside =
    mousePosition.x >= rect.left &&
    mousePosition.x <= rect.right &&
    mousePosition.y >= rect.top &&
    mousePosition.y <= rect.bottom

  const index = layoutList.value.findIndex((item: any) => item.i === dropId)
  
  if (inside && index !== -1) {
    const item = layoutInstance.getItem(dropId)
    // Get final position from the placeholder item
    // Note: grid-layout-plus updates the item in layoutList during drag, 
    // but we should rely on the dragEvent('dragend') to finalize or just take current values.
    // The official example uses dragItem to store x/y during drag, but here we can just use the item in layoutList
    // because the library updates it? 
    // Actually, let's look at the example again. It uses `dragItem` to store state.
    // But `layoutInstance.dragEvent` updates the placeholder position visually.
    // When we drop, we want to place the real item where the placeholder was.
    
    // Let's retrieve the placeholder's current position from the layout list (which should be updated by the library if v-model works?)
    // Actually, `dragEvent` updates the internal state.
    // We need to get the calculated X/Y.
    
    const x = mousePosition.x - rect.left
    const y = mousePosition.y - rect.top
    const newPos = item.calcXY(y, x)
    
    layoutInstance.dragEvent('dragend', dropId, newPos.x, newPos.y, currentDragItem.h, currentDragItem.w)
    layoutList.value.splice(index, 1)
    
    removeChart(currentDragItem.name)
    layoutList.value.push({
      x: newPos.x,
      y: newPos.y,
      w: currentDragItem.w,
      h: currentDragItem.h,
      i: currentDragItem.name,
      isResizable: false
    })
  } else {
    if (index !== -1) {
      layoutInstance.dragEvent('dragend', dropId, 0, 0, currentDragItem.h, currentDragItem.w)
      layoutList.value.splice(index, 1)
    }
  }
}

const leftGridStyle = computed(() =>
  getGridStyle(
    leftRange.value.width,
    leftRange.value.height,
    currentConfig.value,
    chartStatusStore.isEditMode,
  ),
)
const rightGridStyle = computed(() =>
  getGridStyle(
    rightRange.value.width,
    rightRange.value.height,
    currentConfig.value,
    chartStatusStore.isEditMode,
  ),
)

onMounted(() => {
  calRange()
  document.addEventListener('dragover', syncMousePosition)
  window.addEventListener('resize', calRange)
})

onBeforeUnmount(() => {
  document.removeEventListener('dragover', syncMousePosition)
})
</script>

<template>
  <div
    class="chart-container"
    :class="{ 'chart-container_16_9': is16_9, 'edit-mode': chartStatusStore.isEditMode }"
    v-if="showAllChartStore.showAllChart">
    <AddChartPanel
      v-if="chartStatusStore.isEditMode"
      :isAdded="isAdded"
      @dragStart="onDragStart"
      @drag="onDrag"
      @dragEnd="onDragEnd" />

    <div
      class="left-part"
      :class="{ 'left-part_16_9': is16_9, 'left-part_small': isSmall }"
      ref="leftContainer"
      :style="leftGridStyle">
      <GridLayout
        ref="leftLayoutContainer"
        :margin="[currentConfig.margin, currentConfig.margin]"
        v-model:layout="leftLayout"
        :col-num="currentConfig.colNum"
        :row-height="
          (leftRange.height - (currentConfig.rowNum + 1) * currentConfig.margin) /
          currentConfig.rowNum
        "
        :is-draggable="chartStatusStore.isEditMode"
        :is-resizable="chartStatusStore.isEditMode"
        :vertical-compact="true"
        :use-css-transforms="true"
        class="grid-layout-custom">
        <GridItem
          class="grid-item"
          v-for="item in leftLayout"
          :key="item.i"
          :x="item.x"
          :y="item.y"
          :w="item.w"
          :h="item.h"
          :i="item.i"
          drag-allow-from=".vue-draggable-handle">
          <img
            v-if="chartStatusStore.isEditMode"
            src="@/assets/images/icons/handler.png"
            class="vue-draggable-handle handle"
            alt="handle" />
          <div
            v-if="chartStatusStore.isEditMode"
            class="delete-btn"
            @click.stop="removeChart(item.i)">
            <el-icon><Close /></el-icon>
          </div>
          <component :is="componentsMap[item.i]" :left="true" />
        </GridItem>
      </GridLayout>
    </div>
    <div
      class="right-part"
      :class="{ 'right-part_16_9': is16_9, 'right-part_small': isSmall }"
      ref="rightContainer"
      :style="rightGridStyle">
      <GridLayout
        ref="rightLayoutContainer"
        v-model:layout="rightLayout"
        :margin="[currentConfig.margin, currentConfig.margin]"
        :col-num="currentConfig.colNum"
        :row-height="
          (rightRange.height - (currentConfig.rowNum + 1) * currentConfig.margin) /
          currentConfig.rowNum
        "
        :is-draggable="chartStatusStore.isEditMode"
        :is-resizable="chartStatusStore.isEditMode"
        :vertical-compact="true"
        :use-css-transforms="true"
        class="grid-layout-custom">
        <GridItem
          class="grid-item"
          v-for="item in rightLayout"
          :key="item.i"
          :x="item.x"
          :y="item.y"
          :w="item.w"
          :h="item.h"
          :i="item.i"
          drag-allow-from=".vue-draggable-handle">
          <img
            v-if="chartStatusStore.isEditMode"
            src="@/assets/images/icons/handler.png"
            class="vue-draggable-handle handle"
            alt="handle" />
          <div
            v-if="chartStatusStore.isEditMode"
            class="delete-btn"
            @click.stop="removeChart(item.i)">
            <el-icon><Close /></el-icon>
          </div>
          <component :is="componentsMap[item.i]" :left="false" />
        </GridItem>
      </GridLayout>
    </div>
    <!-- 宽屏中央区域数据 -->
    <CenterData v-if="!is16_9" />
  </div>
</template>

<style lang="less" scoped>
.grid-item {
  position: relative;
}

.handle {
  position: absolute;
  width: 24px;
  height: 24px;
  top: 16px;
  right: 16px;
  z-index: 99;
}

.delete-btn {
  position: absolute;
  top: 16px;
  right: 48px;
  width: 24px;
  height: 24px;
  background: rgba(255, 0, 0, 0.5);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 99;
  border-radius: 4px;
}

.chart-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100vw;
  height: calc(100vh - 84px);
  margin-top: 84px;
  z-index: 15;
  pointer-events: none;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
}

.chart-container.edit-mode {
  /* Remove old background */
  background: none;
}

.grid-layout-custom {
  /* Grid background handled by inline style */
  position: relative;
}

.chart-container_16_9 {
  height: calc(100vh - 100px);
  margin-top: 100px;
}

.left-part {
  width: 930px;
  height: 100%;
  pointer-events: auto;
  overflow-y: auto;
  scrollbar-gutter: stable both-edges;

  &::-webkit-scrollbar {
    width: 4px;
    height: 4px;
  }
  &::-webkit-scrollbar-thumb {
    border-radius: 4px;
    background: rgba(255, 255, 255, 0.3);
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }

  .product-data {
    position: absolute;
    top: 0;
    left: 0;
  }
  .product-data_16_9 {
    top: -18px !important;
  }

  .product-data-small {
    top: 108px !important;
  }

  .people-info {
    position: absolute;
    top: 0;
    left: 482px;
  }

  .coal-analysis {
    position: absolute;
    top: 490px;
    left: 482px;
  }

  .coal-analysis_16_9 {
    top: 670px !important;
    left: 0 !important;
  }

  .coal-analysis-small {
    top: 590px !important;
  }
}

.left-part_16_9 {
  width: 18%;
  // height: 946px;
}

.right-part {
  width: 930px;
  height: 100%;
  pointer-events: auto;
  overflow-y: auto;
  scrollbar-gutter: stable both-edges;

  &::-webkit-scrollbar {
    width: 4px;
    height: 4px;
  }
  &::-webkit-scrollbar-thumb {
    border-radius: 4px;
    background: rgba(255, 255, 255, 0.3);
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }

  .people-area {
    position: absolute;
    top: 0;
    right: 0;
  }

  .people-area_16_9 {
    top: 280px !important;
    right: 0 !important;
  }

  .people-area-small {
    top: 350px !important;
  }

  .risk-sum {
    position: absolute;
    top: 0;
    right: 482px;
  }

  .risk-sum_16_9 {
    top: 610px !important;
    right: 0 !important;
  }

  .risk-sum-small {
    top: 600px !important;
  }

  .coal-storage {
    position: absolute;
    top: 482px;
    right: 0;
  }
}

.right-part_16_9 {
  width: 18%;
  // height: 946px;
}

.people-info_16_9 {
  top: -18px !important;
  right: 0;
}

.people-info-small {
  top: 108px !important;
}

:deep(.vgl-item--placeholder) {
  background-color: red !important;
  opacity: 0.5;
  z-index: 100;
}
</style>
