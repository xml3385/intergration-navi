<template>
  <div ref="chartRef" class="echarts-container"></div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue';
import echarts from '@/utils/echarts';

const props = defineProps<{ option: any }>();

const chartRef = ref<HTMLDivElement | null>(null);
let chartInstance: ReturnType<typeof echarts.init> | null = null;

const initAndSet = () => {
  if (!chartRef.value) return;
  if (!chartInstance) {
    chartInstance = echarts.init(chartRef.value, 'dark');
  }
  chartInstance.setOption({ backgroundColor: 'transparent', ...props.option }, true);
};

onMounted(() => {
  initAndSet();
  window.addEventListener('resize', handleResize);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize);
  chartInstance?.dispose();
  chartInstance = null;
});

const handleResize = () => chartInstance?.resize();

watch(() => props.option, initAndSet, { deep: true });
</script>

<style scoped>
.echarts-container {
  width: 100%;
  height: 280px;
}
</style>
