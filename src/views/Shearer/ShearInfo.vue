<script lang="ts" setup>
import { ref, watchEffect } from 'vue'

interface Equipment {
  id: string
  name: string
  iconUrl: string
  dpp: Record<string, any>
}

const props = defineProps<{
  equipmentId: string
}>()

const emit = defineEmits(['close'])

const currentEquipment = ref<Equipment | null>(null)
const equipmentList = ref<Equipment[]>([])

// 初始位置设置（拖拽功能已关闭）
const position = ref({ x: 30, y: 250 }) // 初始位置

// 拖拽功能已关闭，保留以下代码用于未来可能恢复
// // 拖动相关的状态
// const isDragging = ref(false)
// const dragOffset = ref({ x: 0, y: 0 })

// // 开始拖动
// function handleDragStart(e: MouseEvent) {
//   isDragging.value = true
//   dragOffset.value = {
//     x: e.clientX - position.value.x,
//     y: e.clientY - position.value.y,
//   }
// }

// // 拖动中
// function handleDrag(e: MouseEvent) {
//   if (!isDragging.value) return
//   position.value = {
//     x: e.clientX - dragOffset.value.x,
//     y: e.clientY - dragOffset.value.y,
//   }
// }

// // 结束拖动
// function handleDragEnd() {
//   isDragging.value = false
// }

// 添加全局鼠标事件监听（已关闭拖拽功能）
// if (typeof window !== 'undefined') {
//   window.addEventListener('mousemove', handleDrag)
//   window.addEventListener('mouseup', handleDragEnd)
// }

// 加载设备信息
async function loadEquipmentInfo() {
  try {
    const response = await fetch(
      '/bigview/explode/EquipmentExplode/EquipmentInfo/CaiMeiJiInfo.txt',
    )
    const data = await response.json()
    equipmentList.value = data.list
  } catch (error) {
    console.error('Failed to load equipment info:', error)
  }
}

// 初始加载
loadEquipmentInfo()

watchEffect(() => {
  if (props.equipmentId && equipmentList.value.length > 0) {
    currentEquipment.value =
      equipmentList.value.find((item) => item.id === props.equipmentId) || null
  }
})
</script>

<template>
  <div
    v-if="currentEquipment"
    class="equipment-info-panel"
    :style="{
      left: 'auto',
      right: `${position.x}px`,
      top: `${position.y}px`,
    }">
    <div class="info-header">
      <div style="display: flex; align-items: center;">
        <img src="./circle.svg" alt="Circle" style="width: 0.8vw; height: 0.8vw; margin-right: 0.4vw;" />
        <h2>{{ currentEquipment.name }}</h2>
      </div>
      <div class="close-btn" @click="emit('close')">×</div>
    </div>

    <div class="info-content">
      <template v-for="(section, sectionKey) in currentEquipment.dpp" :key="sectionKey">
        <div
          v-if="sectionKey !== '维护和修理历史' && sectionKey !== '数字化模型'"
          class="info-section">
          <h3>{{ sectionKey }}</h3>
          <div class="info-items">
            <template v-for="(value, key) in section" :key="key">
              <!-- 处理字符串类型的值 -->
              <div v-if="typeof value === 'string'" class="info-item">
                <span class="item-label">{{ key }}:</span>
                <span class="item-value">{{ value }}</span>
              </div>
              <!-- 处理嵌套对象 -->
              <template v-else-if="typeof value === 'object' && value !== null">
                <div v-for="(nestedValue, nestedKey) in value" :key="nestedKey" class="info-item">
                  <span class="item-label">{{ nestedKey }}:</span>
                  <span class="item-value">{{ nestedValue }}</span>
                </div>
              </template>
            </template>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<style lang="less">
.equipment-info-panel {
  position: fixed;
  height: 70vh;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 0;
  backdrop-filter: blur(60px);
  box-shadow: 4px 4px 8px 0px rgba(0, 8, 10, 0.3), inset -1px -1px 1px 0px rgba(0, 8, 10, 0.3), inset 1px 1px 1px 0px rgba(255, 255, 255, 0.25);
  width: 18vw;
  color: #fff;
  z-index: 100;
  font-size: 14px;
  display: flex;
  flex-direction: column;
  user-select: none;

  .info-header {
    display: flex;
    align-items: center;
    padding: 0.6vw 0.8vw;
    background: rgba(255, 255, 255, 0.05);
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    position: relative;
    flex-shrink: 0;

    h2 {
      margin: 0;
      font-size: 0.8vw;
      color: #fff;
      font-weight: 600;
      padding-left: 0.4vw;
    }

    .close-btn {
      position: absolute;
      right: 0.8vw;
      top: 50%;
      transform: translateY(-50%);
      width: 1.2vw;
      height: 1.2vw;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.2vw;
      color: rgba(255, 255, 255, 0.6);
      cursor: pointer;
      border-radius: 0.2vw;
      transition: all 0.2s;

      &:hover {
        color: #fff;
        background: rgba(255, 255, 255, 0.1);
      }
    }
  }

  .info-content {
    flex: 1;
    overflow-y: auto;
    padding: 0.6vw;
  }

  // 添加滚动条样式
  .info-content::-webkit-scrollbar {
    width: 0.3vw;
  }

  .info-content::-webkit-scrollbar-thumb {
    background-color: rgba(255, 255, 255, 0.3);
    border-radius: 0.15vw;
  }

  .info-content::-webkit-scrollbar-track {
    background-color: rgba(255, 255, 255, 0.05);
  }

  .info-section {
    margin-bottom: 0.8vw;

    &:last-child {
      margin-bottom: 0;
    }

    h3 {
      color: #fff;
      font-size: 0.7vw;
      margin: 0 0 0.5vw 0;
      font-weight: 600;
      padding: 0.4vw 0.6vw;
      background: rgba(255, 255, 255, 0.05);
      border-left: 0.2vw solid #4a9eff;
    }

    h4 {
      color: #fff;
      font-size: 0.65vw;
      margin: 0.5vw 0 0.4vw;
      font-weight: 500;
    }
  }

  .info-items {
    display: flex;
    flex-direction: column;
    gap: 0.2vw;
  }

  .info-item {
    display: flex;
    padding: 0.4vw 0.6vw;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.05);
    border-radius: 0.2vw;
    line-height: 1.6;

    .item-label {
      font-weight: 500;
      min-width: 4vw;
      color: rgba(255, 255, 255, 0.7);
      flex-shrink: 0;
    }

    .item-value {
      color: #fff;
      word-break: break-all;
      flex: 1;
    }
  }

  .nested-section {
    margin-left: 0;
    margin-top: 0.4vw;

    .info-items {
      gap: 0.2vw;
    }

    .info-item {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.05);
    }
  }

  .array-item {
    padding: 0.4vw 0.6vw;

    .item-value {
      color: #fff;
      line-height: 1.6;
    }
  }

  .item-value.full-width {
    flex: 1;
    min-width: 0;
  }
}

.digital-id {
  position: absolute;
  top: 2.0vh;
  left: 50%;
  transform: translateX(-50%);
  width: 14vw;
  padding: 0.2vw;
  border-radius: 0.4vw;
  background: rgba(28, 28, 35, 0.85);
  backdrop-filter: blur(8px);
  pointer-events: auto;
  box-shadow: 0 0.2vw 0.8vw rgba(0, 0, 0, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: transform 0.2s ease;
  text-align: center;

  .id {
    font-size: 0.8vw;
    color: #fff;
  }
}
</style>
