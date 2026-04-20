<script lang="ts" setup>
defineProps<{
  label: string
  content?: string
  color: string
}>()
</script>

<template>
  <div class="arc-tag" :style="{ backgroundColor: color }">
    <div class="label" :style="{ color: color }">{{ label }}</div>
    <div class="content">{{ content }}</div>
  </div>
</template>

<style lang="less" scoped>
.arc-tag {
  display: inline-block;
  display: inline-flex;
  padding: 2px;
  border-radius: 4px;

  .label {
    padding: 0 4px;
    height: 16px;
    line-height: 16px;
    font-size: 12px;
    background-color: #28282A;
    margin-right: 8px;
    border-radius: 4px;
    letter-spacing: 1px;
  }
}
</style>
