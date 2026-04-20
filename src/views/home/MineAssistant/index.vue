<template>
  <div class="mine-assistant">
    <div class="mine-assistant-header">
      <div class="mine-assistant-title">
        <img src="./avatar-ai.svg" />
        <div class="assistant-tabs">
          <span
            v-for="item in assistants"
            :key="item.key"
            class="assistant-tab"
            :class="{ active: item.key === activeAssistant }"
            @click="activeAssistant = item.key"
          >
            {{ item.label }}
          </span>
        </div>
      </div>
      <div class="close-button" @click="handleClose">
        <Close />
      </div>
    </div>
    <div class="mine-assistant-content">
      <template v-if="activeAssistant === 'regulation'">
        <ChatBot :models="models" @preview-reference="handlePreview" />
      </template>
      <TimeSeriesAssistant v-else-if="activeAssistant === 'timeseries'" />
      <SafetyTroubleshootingAssistant v-else />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { Close } from '@element-plus/icons-vue';
import { ChatBot, RAGQueryAdapter, type ModelConfig, type RetrievalItem } from '@/components/chatbot';
import { useShowLeftPart } from '@/store/useChartStatus';
import TimeSeriesAssistant from './components/TimeSeriesAssistant.vue';
import SafetyTroubleshootingAssistant from './components/SafetyTroubleshootingAssistant.vue';

const showAllChartStore = useShowLeftPart();

type AssistantKey = 'regulation' | 'timeseries' | 'safety';

const assistants: { key: AssistantKey; label: string }[] = [
  { key: 'regulation', label: '安规智能助手' },
  { key: 'timeseries', label: '时序分析智能助手' },
  { key: 'safety', label: '安全生产排障助手' },
];

const activeAssistant = ref<AssistantKey>('regulation');

// 配置模型（保持原安规助手逻辑不变）
const models = ref<ModelConfig[]>([
  {
    name: '安规查询',
    introduction: '安全规程检索增强（不支持多轮对话）',
    adapter: new RAGQueryAdapter('/kkjy/generate_reply'),
  },
]);

// 处理关闭
const handleClose = () => {
  showAllChartStore.showMineAssistant = false;
};

// 处理文档预览
const handlePreview = (item: RetrievalItem) => {
  console.log('预览文档:', item);
  // 可以在这里添加文档预览逻辑
};
</script>

<style lang="less" scoped>
.mine-assistant {
  position: fixed;
  right: 16px;
  top: 10vh;
  width: 30vw;
  height: 80vh;
  background: rgba(0, 0, 0, 0.05);
  border-radius: 21.72px;
  backdrop-filter: blur(80px);
  box-shadow:
    2.71px 2.71px 5.43px 0px rgba(0, 8, 10, 0.3),
    inset 0.68px 0.68px 0.68px 0px rgba(255, 255, 255, 0.25),
    inset -0.68px -0.68px 0.68px 0px rgba(0, 8, 10, 0.3);
  z-index: 1000;
  display: flex;
  flex-direction: column;
  overflow: hidden;

  .mine-assistant-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 32px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);

    .mine-assistant-title {
      font-size: 20px;
      font-weight: bold;
      color: #ffffff;
      letter-spacing: 0.1em;
      display: flex;
      align-items: center;
      gap: 12px;

      .assistant-tabs {
        display: flex;
        align-items: center;
        gap: 8px;
        background: rgba(0, 0, 0, 0.15);
        padding: 4px;
        border-radius: 999px;
      }

      .assistant-tab {
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 14px;
        cursor: pointer;
        color: rgba(255, 255, 255, 0.7);
        transition:
          background-color 0.2s,
          color 0.2s;
        white-space: nowrap;
      }

      .assistant-tab.active {
        background: linear-gradient(90deg, #7f1dff, #003cff);
        color: #ffffff;
      }
    }

    .close-button {
      width: 32px;
      height: 32px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      transition: opacity 0.3s;

      &:hover {
        opacity: 0.7;
      }
    }
  }

  .mine-assistant-content {
    flex: 1;
    overflow: hidden;
    padding: 16px;
  }
}
</style>

