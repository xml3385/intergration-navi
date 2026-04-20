<template>
  <div class="data-assistant">
    <div class="data-assistant-header">
      <span class="data-assistant-title">
        <img src="../MineAssistant/avatar-ai.svg" />
        矿山智能助手
      </span>
      <div class="close-button" @click="handleClose">
        <Close />
      </div>
    </div>
    <div class="data-assistant-content">
      <iframe
        :src="iframeUrl"
        class="data-iframe"
        frameborder="0"
        allowfullscreen
        allow="camera;microphone"
      ></iframe>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Close } from '@element-plus/icons-vue'
import { useShowLeftPart } from '@/store/useChartStatus'

const showAllChartStore = useShowLeftPart()

// iframe URL
const iframeUrl = ref('https://chat.minepilot.cn:12345/chat')

// 处理关闭
const handleClose = () => {
  showAllChartStore.showDataAssistant = false
}
</script>

<style lang="less" scoped>
.data-assistant {
  position: fixed;
  right: 16px;
  top: 10vh;
  width: 70vw;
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

  .data-assistant-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 32px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);

    .data-assistant-title {
      font-size: 20px;
      font-weight: bold;
      color: #ffffff;
      letter-spacing: 0.1em;
      display: flex;
      align-items: center;
      gap: 8px;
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

  .data-assistant-content {
    flex: 1;
    overflow: hidden;
    padding: 16px;
    display: flex;

    .data-iframe {
      width: 100%;
      height: 100%;
      border: none;
      border-radius: 8px;
      background: #ffffff;
    }
  }
}
</style>

