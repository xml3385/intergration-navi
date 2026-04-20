<script lang="ts" setup>
import { VNode } from 'vue'

defineProps<{
  icon: VNode
  name: string
}>()
</script>

<template>
  <div class="tab-item">
    <el-icon class="mb-2px" :size="22"><component :is="icon"></component></el-icon>
    <div class="name">{{ name }}</div>
  </div>
</template>

<style lang="less" scoped>
.tab-item {
  text-align: center;

  .name {
    font-size: 8px;
  }
}
</style>
