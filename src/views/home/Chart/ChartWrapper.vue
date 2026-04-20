<script lang="ts" setup>
import { ref, inject, h } from 'vue'

const props = defineProps<{
  title: string
  chartName: string
  width?: string
  height?: string
  left?: boolean
  isSmall?: boolean
}>()

const chartRef = ref<HTMLElement>()
const is16_9 = inject('is16_9', false)
const isSmall = inject('isSmall', false)
</script>

<template>
  <div
    ref="chartRef"
    class="chart-wrapper"
    :class="{ 'chart-wrapper-small': isSmall, 'chart-wrapper_16_9': is16_9 }">
    <div class="chart-wrapper-header">
      <div class="chart-wrapper-header-title">
        {{ title }}
      </div>
    </div>
    <div class="chart-wrapper-content">
      <slot></slot>
    </div>
    <!-- 背景打光 -->
    <div class="chart-bg-top-light" :class="{ 'chart-bg-top-light_right': !props.left }"></div>
    <div
      class="chart-bg-top-light-blur"
      :class="{ 'chart-bg-top-light-blur_right': !props.left }"></div>
    <div
      class="chart-bg-bottom-light"
      :class="{ 'chart-bg-bottom-light_right': !props.left }"></div>
  </div>
</template>

<style lang="less" scoped>
.chart-wrapper {
  // overflow: hidden;
  width: 100%;
  height: 100%;
  position: relative;
  box-sizing: border-box;
  padding: 32px;
  border-radius: 32px;
  background: linear-gradient(224deg, rgba(128, 185, 255, 0.1) 0%, rgba(0, 0, 0, 0.1) 65%);
  backdrop-filter: blur(90px);
  box-shadow:
    0px 4px 10px 0px rgba(0, 0, 0, 0.3),
    inset 1px -1px 1px 0px rgba(0, 8, 10, 0.3),
    inset -1px 1px 1px 0px rgba(255, 255, 255, 0.25);

  .chart-bg-top-light {
    position: absolute;
    top: 0;
    right: 0;
    width: 300px;
    height: 300px;
    background: url('@/assets/images/bg-light-rt.png') no-repeat right top;
    z-index: -1;
  }

  .chart-bg-top-light_right {
    transform: rotateY(180deg);
    right: auto;
    left: 0;
  }

  .chart-bg-top-light-blur {
    position: absolute;
    top: 0;
    right: 0;
    width: 300px;
    height: 300px;
    background: url('@/assets/images/bg-light-rt.png') no-repeat right top;
    filter: blur(10px);
    z-index: -1;
  }
  .chart-bg-top-light-blur_right {
    transform: rotateY(180deg);
    right: auto;
    left: 0;
  }

  .chart-bg-bottom-light {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 300px;
    height: 300px;
    background: url('@/assets/images/bg-light-lb.png') no-repeat left bottom;
    z-index: -1;
  }
  .chart-bg-bottom-light_right {
    transform: rotateY(180deg);
    right: 0;
    left: auto;
  }

  .chart-wrapper-header {
    .chart-wrapper-header-title {
      font-size: 20px;
      font-weight: bold;
      line-height: normal;
      letter-spacing: normal;
      color: #ffffff;
    }
  }

  .chart-wrapper-content {
    height: calc(100% - 26px);
    position: relative;
  }
}

.chart-wrapper_16_9 {
  overflow: hidden;
  padding: 1.2% 3.3%;
  border-radius: 24px;

  .chart-bg-top-light {
    background: url('@/assets/images/bg-light-rt@16_9.png') no-repeat right top;
    width: 18%;
    height: 18%;
  }

  .chart-bg-top-light-blur {
    background: url('@/assets/images/bg-light-rt@16_9.png') no-repeat right top;
    width: 18%;
    height: 18%;
  }

  .chart-bg-bottom-light {
    background: url('@/assets/images/bg-light-lb@16_9.png') no-repeat left bottom;
    width: 18%;
    height: 18%;
  }

  .chart-wrapper-header {
    padding: 1.6% 0 0.8%;
    .chart-wrapper-header-title {
      font-size: 1vw;
    }
  }

  .chart-wrapper-content {
    height: calc(100% - 74px);
    position: relative;
  }
}
</style>
