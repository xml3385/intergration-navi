<script lang="ts" setup>
import { computed } from 'vue'
import { useWindowSize, useNow } from '@vueuse/core'
import timeAxisImg from '@/assets/images/common/time-axis.png'
import timePointImg from '@/assets/images/common/time-point.png'
import { getPercentageOfDay } from '@/utils/time'

const TIMELIST = [
  '0:00',
  '2:00',
  '4:00',
  '6:00',
  '8:00',
  '10:00',
  '12:00',
  '14:00',
  '16:00',
  '18:00',
  '20:00',
  '22:00',
  '24:00',
]
const now = useNow()
const { width } = useWindowSize()
const currentPercentageOfDay = computed(() => getPercentageOfDay(now.value))
</script>

<template>
  <div class="time-axis">
    <div
      class="background-image"
      :style="{ width: `${currentPercentageOfDay * width - 16}px` }"></div>
    <slot></slot>
  </div>
</template>

<style lang="less" scoped>
.time-axis {
  left: 0;
  width: 100vw;
  height: 5px;
  background: rgba(255, 255, 255, 0.2);
}

.background-image {
  position: absolute;
  top: 0;
  left: 0;
  height: 5px;
  background: linear-gradient(270deg, #0080ff 0%, #4dbd4c 100%);
  opacity: 0.8;
  box-shadow: 0 0 4px rgba(0, 128, 255, 0.3);
  filter: blur(1px);
}
</style>
