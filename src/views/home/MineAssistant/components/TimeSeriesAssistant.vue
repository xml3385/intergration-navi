<template>
  <div class="assistant-wrapper">
    <ChatBot :models="models" />
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { ChatBot, type ModelConfig } from '@/components/chatbot';
import { DifyChatAdapter } from './difyChatAdapter';

const models = ref<ModelConfig[]>([
  {
    name: '时序分析助手',
    introduction: '针对监测点数据进行时序分析与预测',
    adapter: new DifyChatAdapter({
      apiKey: 'app-KOUFaPpmy3l8SrHowcrD7N1B',
    }),
  },
]);
</script>

<style scoped>
.assistant-wrapper {
  width: 100%;
  height: 100%;
}
</style>

