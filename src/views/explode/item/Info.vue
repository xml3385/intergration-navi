<script lang="ts" setup>
import { onMounted, ref, watch, watchEffect } from 'vue'
import { useRoute } from 'vue-router'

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
const route = useRoute()

// 拖动相关的状态
const isDragging = ref(false)
const position = ref({ x: 30, y: 200 }) // 初始位置
const dragOffset = ref({ x: 0, y: 0 })

// 开始拖动
function handleDragStart(e: MouseEvent) {
  isDragging.value = true
  dragOffset.value = {
    x: e.clientX - position.value.x,
    y: e.clientY - position.value.y,
  }
}

// 拖动中
function handleDrag(e: MouseEvent) {
  if (!isDragging.value) return
  position.value = {
    x: e.clientX - dragOffset.value.x,
    y: e.clientY - dragOffset.value.y,
  }
}

// 结束拖动
function handleDragEnd() {
  isDragging.value = false
}

// 添加全局鼠标事件监听
if (typeof window !== 'undefined') {
  window.addEventListener('mousemove', handleDrag)
  window.addEventListener('mouseup', handleDragEnd)
}

// 加载设备信息
async function loadEquipmentInfo() {
  const idToSrc = {
    '012': '/bigview/explode/EquipmentExplode/EquipmentInfo/CMJ_GunTong_Left.txt',
    '004': '/bigview/explode/EquipmentExplode/EquipmentInfo/CMJ_GunTong_Right.txt',
    '013': '/bigview/explode/EquipmentExplode/EquipmentInfo/CMJ_ChiLunZu_Left.txt',
    '005': '/bigview/explode/EquipmentExplode/EquipmentInfo/CMJ_ChiLunZu_Right.txt',
    '006': '/bigview/explode/EquipmentExplode/EquipmentInfo/CMJ_Driver_Left.txt',
    '015': '/bigview/explode/EquipmentExplode/EquipmentInfo/CMJ_Driver_Right.txt',
  }

  try {
    const response = await fetch(idToSrc[route.params.id])
    const data = await response.json()
    equipmentList.value = data.list
  } catch (error) {
    console.error('Failed to load equipment info:', error)
  }
}

watchEffect(() => {
  if (props.equipmentId && equipmentList.value.length > 0) {
    currentEquipment.value =
      equipmentList.value.find((item) => item.id === props.equipmentId) || null
  }
})

onMounted(() => {
  loadEquipmentInfo()
})
</script>

<template>
  <div
    v-if="currentEquipment"
    class="equipment-info-panel"
    :style="{
      right: 'auto',
      left: `${position.x}px`,
      top: `${position.y}px`,
      cursor: isDragging ? 'grabbing' : 'auto',
    }">
    <div class="info-header" @mousedown="handleDragStart" :style="{ cursor: 'grab' }">
      <h2>{{ currentEquipment.name }}</h2>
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
                <div class="nested-section">
                  <h4>{{ key }}</h4>
                  <div class="info-items">
                    <div
                      v-for="(nestedValue, nestedKey) in value"
                      :key="nestedKey"
                      class="info-item">
                      <span class="item-label">{{ nestedKey }}:</span>
                      <span class="item-value">{{ nestedValue }}</span>
                    </div>
                  </div>
                </div>
              </template>
            </template>
          </div>
        </div>
      </template>
    </div>
  </div>
  <div class="digital-id" v-if="currentEquipment">
    <div class="id">物料编码: 01010007-{{ Math.floor(Math.random() * 100) }}</div>
    <img class="mt-12px" src="@/assets/images/digital-id.png" alt="数字ID" width="180" />
  </div>
</template>

<style lang="less">
.equipment-info-panel {
  position: fixed;
  height: 700px;
  background: rgba(0, 0, 0, 0.85);
  border-radius: 12px;
  padding: 0;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
  width: 360px;
  color: #fff;
  z-index: 100;
  font-size: 14px;
  display: flex;
  flex-direction: column;
  user-select: none;

  .info-header {
    display: flex;
    align-items: center;
    padding: 16px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    position: relative;
    flex-shrink: 0;

    h2 {
      margin: 0;
      font-size: 18px;
      color: #fff;
      font-weight: 500;
    }

    .close-btn {
      position: absolute;
      right: 16px;
      top: 30%;
      transform: translateY(-50%);
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      color: rgba(255, 255, 255, 0.6);
      cursor: pointer;
      border-radius: 4px;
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
    padding: 16px;
  }

  // 添加滚动条样式
  .info-content::-webkit-scrollbar {
    width: 4px;
  }

  .info-content::-webkit-scrollbar-thumb {
    background-color: rgba(255, 255, 255, 0.2);
    border-radius: 2px;
  }

  .info-content::-webkit-scrollbar-track {
    background-color: transparent;
  }

  .info-section {
    margin-bottom: 20px;

    &:last-child {
      margin-bottom: 0;
    }

    h3 {
      color: #fff;
      font-size: 15px;
      margin-bottom: 12px;
      font-weight: 500;
      position: relative;
      padding-left: 12px;

      &::before {
        content: '';
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
        width: 4px;
        height: 16px;
        background: #1a73e8;
        border-radius: 2px;
      }
    }

    h4 {
      color: #fff;
      font-size: 14px;
      margin: 12px 0 8px;
      font-weight: 500;
    }
  }

  .info-items {
    display: grid;
    gap: 8px;
  }

  .info-item {
    display: flex;
    padding: 8px 12px;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 6px;
    line-height: 1.5;
    transition: background-color 0.2s;

    &:hover {
      background: rgba(255, 255, 255, 0.1);
    }

    .item-label {
      font-weight: normal;
      min-width: 100px;
      color: rgba(255, 255, 255, 0.6);
      flex-shrink: 0;
    }

    .item-value {
      color: #fff;
      word-break: break-all;
    }
  }

  .nested-section {
    margin-left: 12px;
    margin-top: 8px;

    .info-items {
      gap: 6px;
    }

    .info-item {
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.1);

      &:hover {
        background: rgba(255, 255, 255, 0.08);
        border-color: rgba(255, 255, 255, 0.2);
      }
    }
  }

  .array-item {
    padding: 8px 12px;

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
  top: 48px;
  left: 50%;
  transform: translateX(-50%);
  width: 280px;
  padding: 4px;
  border-radius: 8px;
  background: rgba(28, 28, 35, 0.85);
  backdrop-filter: blur(8px);
  pointer-events: auto;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: transform 0.2s ease;
  text-align: center;

  .id {
    font-size: 16px;
    color: #fff;
  }
}
</style>
