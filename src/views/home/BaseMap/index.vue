<script lang="ts" setup>
import { useShowLeftPart } from '@/store/useChartStatus'

defineProps<{
  imgSrc: string
  naturalWidth: number
  naturalHeight: number
  marks: {
    src: string
    x: number
    y: number
    width: number
    height: number
  }[]
}>()
const showLeftPartStore = useShowLeftPart()
</script>

<template>
  <iframe
    ref="undergroundIframe"
    id="u3d-iframe"
    src="/bigview/TunnelPage/TunnelPage.html"
    width="100%"
    frameborder="0"
    height="100%"
    :style="{ pointerEvents: showLeftPartStore.showLeftPart ? 'none' : 'auto' }"></iframe>
</template>

<style lang="less" scoped>
.background-wrapper {
  position: relative;
  .mark {
    position: absolute;
    z-index: 2;
  }
}
</style>
