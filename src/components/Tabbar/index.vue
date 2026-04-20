<script lang="ts" setup>
import { ref, VNode, watchEffect } from 'vue'

const props = defineProps<{
  menuItems: { component: VNode; onClick: () => void }[]
  type: 'circle' | 'rect'
  size: 'large' | 'small' | 'default'
  width: number
  activeIndex: number
}>()
const emit = defineEmits(['update:activeIndex'])
const activeIndex = ref(props.activeIndex)

watchEffect(() => {
  props.menuItems?.[activeIndex.value]?.onClick()
  emit('update:activeIndex', activeIndex.value)
})
</script>

<template>
  <div class="menu-bar" :style="{ borderRadius: type === 'circle' ? '32px' : '4px' }">
    <el-button
      v-for="(item, index) in menuItems"
      class="button"
      :style="{ width: width / menuItems.length + 'px' }"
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
</template>

<style lang="less" scoped>
.menu-bar {
  background-color: rgba(25, 40, 55, 0.6);
  backdrop-filter: blur(2px);
  .button {
    margin-left: 0 !important;
    color: #fff;
  }
  .inactive {
    color: #ccc;
    &:hover {
      background-color: rgba(25, 40, 55, 0.6) !important;
    }
  }
}
</style>
