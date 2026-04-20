<script lang="ts" setup>
const props = defineProps<{
  title: string
  chartName: string
  widthRatio?: string
  heightRatio?: string
}>()
</script>

<template>
  <div class="chart-wrapper">
    <div class="chart-wrapper-header">
      <div class="chart-wrapper-header-title">
        {{ title }}
      </div>
    </div>
    <div class="chart-wrapper-content">
      <slot></slot>
    </div>
  </div>
</template>

<style lang="less" scoped>
.chart-wrapper {
  width: 100%;
  height: 30vh;
  margin-bottom: 16px;
  border-radius: 16px;
  opacity: 1;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(60px);
  box-shadow:
    4px 4px 8px 0px rgba(0, 8, 10, 0.3),
    inset -1px -1px 1px 0px rgba(0, 8, 10, 0.3),
    inset 1px 1px 1px 0px rgba(255, 255, 255, 0.25);

  .chart-wrapper-header {
    height: 32px;
    position: relative;

    .chart-wrapper-header-title {
      font-family: 'Arial', sans-serif;
      font-size: 16px;
      font-weight: 500;
      line-height: normal;
      letter-spacing: 0em;
      color: #ffffff;
      padding-left: 24px;
      padding-top: 12px;
    }
  }

  .chart-wrapper-content {
    width: calc(100% - 32px);
    height: calc(100% - 64px);
    margin-left: 16px;
    margin-right: 16px;
    margin-bottom: 16px;
  }
}
</style>
