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
    name: '安全生产排障助手',
    introduction: '辅助定位和排查安全生产相关故障',
    adapter: new DifyChatAdapter({
      apiKey: 'app-Dsyz3WUmiFIiN59VRRS5HTdJ',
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

