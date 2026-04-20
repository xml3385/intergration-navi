<script lang="ts" setup>
import { PropType } from 'vue'
import peopleInfoImg from '@/assets/images/chart-preview/people-info.png'
import productDataImg from '@/assets/images/chart-preview/product-data.png'
import coalAnalysisImg from '@/assets/images/chart-preview/coal-analysis.png'
import peopleAreaImg from '@/assets/images/chart-preview/people-area.png'
import riskSumImg from '@/assets/images/chart-preview/risk-sum.png'
import coalStorageImg from '@/assets/images/chart-preview/coal-storage.png'

defineProps({
  isAdded: {
    type: Function as PropType<(name: string) => boolean>,
    required: true
  }
})

const allComponents = [
  { name: 'PeopleInfo', label: '人员信息', img: peopleInfoImg, w: 1, h: 1 },
  { name: 'ProductData', label: '生产指标', img: productDataImg, w: 1, h: 2 },
  { name: 'CoalAnalysis', label: '煤质分析', img: coalAnalysisImg, w: 1, h: 1 },
  { name: 'PeopleArea', label: '人员分布', img: peopleAreaImg, w: 1, h: 1 },
  { name: 'RiskSum', label: '安全风险', img: riskSumImg, w: 1, h: 1 },
  { name: 'CoalStorage', label: '储煤监测', img: coalStorageImg, w: 2, h: 1 },
]

const emit = defineEmits(['dragStart', 'drag', 'dragEnd'])

const onDragStart = (comp: any, event: DragEvent) => {
  emit('dragStart', comp, event)
}

const onDrag = (event: DragEvent) => {
  emit('drag', event)
}

const onDragEnd = (event: DragEvent) => {
  emit('dragEnd', event)
}
</script>

<template>
  <div class="add-panel">
    <div class="add-title">添加图表</div>
    <div class="add-list">
      <div
        v-for="comp in allComponents"
        :key="comp.name"
        class="add-item"
        :class="{ 'is-added': isAdded(comp.name) }"
        draggable="true"
        @dragstart="onDragStart(comp, $event)"
        @drag="onDrag"
        @dragend="onDragEnd">
        <div class="item-img">
          <img :src="comp.img" alt="" />
        </div>
        <div class="item-info">
          <div class="item-label">{{ comp.label }}</div>
        </div>
        <div class="item-size">{{ comp.w }} x {{ comp.h }}</div>
        <div class="item-status" v-if="isAdded(comp.name)">已添加</div>
      </div>
    </div>
  </div>
</template>

<style lang="less" scoped>
.add-panel {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 800px;
  height: 600px;
  background: rgba(13, 26, 45, 0.95);
  border: 1px solid #00ff00;
  padding: 40px 20px 20px;
  z-index: 100;
  pointer-events: auto;
  display: flex;
  flex-direction: column;
  border-radius: 8px;
  box-shadow: 0 0 20px rgba(0, 255, 0, 0.2);
  
  .add-title {
    color: white;
    font-size: 24px;
    margin-top: 0;
    margin-bottom: 5px;
    text-align: center;
    font-weight: bold;
  }
  
  .add-list {
    flex: 1;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    overflow-y: auto;
    padding: 10px;
    align-content: center; /* Center grid content vertically */
    
    .add-item {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 8px;
      padding: 15px;
      cursor: grab;
      transition: all 0.3s;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      position: relative;
      height: 200px; /* Fixed height for better alignment */
      
      &:hover {
        background: rgba(255, 255, 255, 0.1);
        border-color: #00ff00;
        transform: translateY(-2px);
      }

      .item-size {
        position: absolute;
        top: 10px;
        right: 10px;
        background: rgba(0, 162, 255, 0.8);
        color: white;
        padding: 2px 8px;
        border-radius: 4px;
        font-size: 12px;
      }

      &.is-added {
        opacity: 0.6;
        border-style: dashed;
        
        .item-status {
          position: absolute;
          top: 10px;
          left: 10px;
          background: #00ff00;
          color: black;
          padding: 2px 8px;
          border-radius: 4px;
          font-size: 12px;
        }
      }
      
      .item-img {
        width: 100%;
        flex: 1;
        background: rgba(0, 0, 0, 0.3);
        margin-bottom: 10px;
        border-radius: 4px;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        
        img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
      }
      
      .item-info {
        text-align: center;
        
        .item-label {
          color: white;
          font-size: 16px;
          margin-bottom: 4px;
        }
      }
    }
  }
}
</style>
