<script lang="ts" setup>
import { computed, ref, provide } from 'vue'
import { useWindowSize } from '@vueuse/core'
import Title from '@/components/Title/index.vue'
import TimeAxis from '@/components/TimeAxis/index.vue'
import BaseMap from './BaseMap/index.vue'
import Chart from './Chart/index.vue'
import { marks } from './home.data'
import MonitorModal from './Monitor/index.vue'
import Navigator from './Navigator/index.vue'
import MineAssistant from './MineAssistant/index.vue'
import DataAssistant from './DataAssistant/index.vue'
import { useShowLeftPart } from '@/store/useChartStatus'
import { useRouterChangeListener } from '@/hooks/3d/useRouterChangeListener'

const monitorRef = ref()
const baseMapRef = ref()
const { width, height } = useWindowSize()
const is16_9 = computed(() => width.value / height.value < 22 / 9)
const isSmall = computed(() => height.value < 950)
const showAllChartStore = useShowLeftPart()
provide('is16_9', is16_9)
provide('isSmall', isSmall)
useRouterChangeListener({ monitorRef })
</script>

<template>
  <div class="home" :class="{ home_16_9: is16_9 }">
    <div class="right-part">
      <BaseMap
        class="base-map"
        imgSrc="/bigview/images/background/home.png"
        :naturalWidth="5120"
        :naturalHeight="2878"
        :marks="marks"
        :style="{ pointerEvents: 'auto' }"
        ref="baseMapRef" />
      <Title @resetAll="() => {}"></Title>
      <TimeAxis class="time-axis"></TimeAxis>
      <MonitorModal ref="monitorRef" />
      <Chart />
      <Navigator class="navigator" />
      <MineAssistant v-if="showAllChartStore.showMineAssistant" />
      <DataAssistant v-if="showAllChartStore.showDataAssistant" />
    </div>
    <div
      class="show-navigator"
      :class="{ 'show-navigator_16_9': is16_9 }"
      @click="showAllChartStore.showNavigator = !showAllChartStore.showNavigator"
      v-if="showAllChartStore.showAllChart && !showAllChartStore.showNavigator">
      <img src="@/assets/images/system.png" alt="show-navigator" />
      <span class="system-name">子系统页面</span>
    </div>
  </div>
</template>

<style lang="less" scoped>
.home {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  display: flex;

  &::after {
    content: '';
    display: block;
    position: absolute;
    top: -450px;
    left: 50%;
    transform: translateX(-50%);
    width: 2800px;
    height: 900px;
    background: rgba(86, 184, 255, 0.6);
    border-radius: 100%;
    z-index: 1;
    filter: blur(400px);
    pointer-events: none;
  }

  .right-part {
    flex: 1;
    height: 100vh;
    background-color: #000;
    position: relative;
    overflow: hidden;
  }

  .time-axis {
    position: absolute;
    bottom: 2px;
    z-index: 10;
  }

  .image-container {
    position: fixed;
    cursor: grab;
  }

  .navigator {
    position: fixed;
    bottom: calc((98% - 946px) / 2);
    left: 50%;
    transform: translateX(-50%);
    z-index: 10;
  }

  @media (min-width: 3001px) {
    .navigator {
      transform: translateX(-50%) scale(1.5) translateY(-25%);
    }
  }

  .show-navigator {
    position: fixed;
    bottom: 32px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 10;
    border-radius: 64px;
    width: 280px;
    height: 72px;
    padding: 18px 52px;
    box-sizing: border-box;
    cursor: pointer;
    background: linear-gradient(180deg, rgba(128, 185, 255, 0.1) 0%, rgba(0, 0, 0, 0.1) 100%);
    backdrop-filter: blur(79.99px);
    box-shadow:
      8px 8px 16px 0px rgba(0, 8, 10, 0.3),
      inset 0px -1px 1px 0px rgba(0, 8, 10, 0.3),
      inset 0px 1px 1px 0px rgba(255, 255, 255, 0.25);

    img {
      vertical-align: middle;
      margin-right: 12px;
      width: 32px;
    }

    .system-name {
      font-size: 24px;
      font-weight: 500;
      line-height: normal;
      text-align: center;
      letter-spacing: 0.1em;
      color: #ffffff;
    }
  }

  .show-navigator_16_9 {
    width: 180px;
    height: 54px;
    padding: 10px 26px;
    img {
      width: 24px;
    }
    .system-name {
      font-size: 16px;
    }
  }
}

.home_16_9 {
  &::after {
    width: 1600px;
    height: 500px;
    top: -250px;
    filter: blur(230px);
  }

  .navigator {
    bottom: 32px;
  }

  @media (min-width: 3001px) {
    .navigator {
      transform: translateX(-50%) scale(1.5) translateY(-25%);
    }
  }
}
</style>
