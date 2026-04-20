<script lang="ts" setup>
import { ref, VNode, watchEffect } from 'vue'
import { DArrowRight, DArrowLeft } from '@element-plus/icons-vue'
const props = defineProps<{
  menuItems: { component: VNode; onClick: () => void }[]
  type: 'circle' | 'rect'
  size: 'large' | 'small' | 'default'
  width: number
  activeIndex: number
}>()
const emit = defineEmits(['update:activeIndex'])
const activeIndex = ref(props.activeIndex)
const isCollapsed = ref(false)

watchEffect(() => {
  props.menuItems?.[activeIndex.value]?.onClick()
  emit('update:activeIndex', activeIndex.value)
})

const toggleCollapse = () => {
  isCollapsed.value = !isCollapsed.value
}

const handleMouseEnter = () => {
  isCollapsed.value = false
}
</script>

<template>
  <div class="menu-wrapper" 
    :class="{ 'is-collapsed': isCollapsed }">
    <div class="menu-bar">
      <div class="menu-content">
        <el-button
          v-for="(item, index) in menuItems"
          :key="index"
          class="button"
          :class="{ inactive: activeIndex !== index }"
          :text="activeIndex === index ? false : true"
          :type="activeIndex === index ? 'primary' : ''"
          :round="type === 'circle' ? true : false"
          color="#4B4D4F"
          :size="size"
          @click="activeIndex = index">
          <component :is="item.component"></component>
        </el-button>
      </div>
      <div class="collapse-button" @click="toggleCollapse">
        <el-icon class="collapse-icon">
          <DArrowRight v-if="isCollapsed"></DArrowRight>
          <DArrowLeft v-else></DArrowLeft>
        </el-icon>
      </div>
    </div>
  </div>
</template>

<style lang="less" scoped>
.menu-wrapper {
  position: fixed;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
  transition: transform 0.3s ease-in-out;

  &.is-collapsed {
    transform: translate(-120px, -50%);
    
    .menu-content {
      opacity: 0;
    }
  }

  .menu-bar {
    position: relative;
    display: flex;
    align-items: stretch;
    align-items: center;
  }

  .menu-content {
    display: flex;
    flex-direction: column;
    gap: 8px;
    transition: opacity 0.3s ease-in-out;
    opacity: 1;
    width: 120px;
    max-height: 64vh;
    background-color: rgba(25, 40, 55, 0.6);
    border-radius: 0 8px 8px 0;
    overflow-y: auto;

    /* 隐藏滚动条 - Chrome, Safari, Opera */
    &::-webkit-scrollbar {
      width: 0;
      background: transparent;
    }

    /* 隐藏滚动条 - Firefox */
    scrollbar-width: none;

    /* 隐藏滚动条 - IE, Edge */
    -ms-overflow-style: none;
  }

  .button {
    margin: 0 !important;
    color: #fff;
    width: 100% !important;
    height: auto !important;
    white-space: normal !important;
    word-break: break-word;
    line-height: 1.2;
    padding: 8px !important;
  }

  .inactive {
    color: #ccc;
    &:hover {
      background-color: rgba(25, 40, 55, 0.6) !important;
    }
  }

  .collapse-button {
    height: 32px;
    padding: 4px;
    width: 24px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    background-color: rgba(64,158,255,1);
    border-radius: 0 8px 8px 0;
    user-select: none;
    position: relative;

    &:hover {
      background-color: rgba(64,158,255,0.8);
    }

    .collapse-icon {
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      pointer-events: none;  // 确保图标不会阻止点击事件
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
}
</style>
