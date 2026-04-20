<script lang="ts" setup>
import { ref, watch } from 'vue'
import { MdPreview } from 'md-editor-v3'
import 'md-editor-v3/lib/preview.css'
import { sleep } from '@/utils/time'

const props = defineProps<{
  type: 'left' | 'right'
  htmlContent: string
}>()

const renderContent = ref('')
const loadingDots = ref('...')
const isStreaming = ref(false)

// 处理加载动画
async function updateLoadingDots() {
  while (props.htmlContent === '思考中...') {
    loadingDots.value = '.'
    await sleep(300)
    loadingDots.value = '..'
    await sleep(300)
    loadingDots.value = '...'
    await sleep(300)
  }
}

// 处理流式内容
watch(
  () => props.htmlContent,
  (newContent) => {
    if (props.type === 'right') {
      renderContent.value = newContent
    } else if (newContent === '思考中...') {
      renderContent.value = '思考中'
      updateLoadingDots()
    } else {
      // 处理流式内容
      if (!isStreaming.value) {
        renderContent.value = ''
        isStreaming.value = true
      }
      renderContent.value += newContent
    }
  },
  { immediate: true },
)

// 当内容完成时重置流状态
watch(
  () => props.htmlContent,
  () => {
    if (props.htmlContent && props.htmlContent !== '思考中...') {
      isStreaming.value = false
    }
  },
)
</script>

<template>
  <div class="content-wrapper">
    <div class="left-avatar">
      <img v-if="type === 'left'" src="@/assets/images/logos/logo-ai.png" width="64" />
    </div>
    <div
      class="content"
      :class="{ 'right-content': type === 'right' }"
      :style="{ textAlign: type }">
      <span v-if="type === 'right'" class="paragraph">{{ renderContent }}</span>

      <template v-else>
        <span v-if="htmlContent === '思考中...'" class="paragraph">
          {{ renderContent }}{{ loadingDots }}
        </span>
        <md-preview
          v-if="htmlContent !== '思考中...'"
          :modelValue="renderContent"
          :preview-theme="'github'"
          class="result-markdown" />
      </template>
    </div>
    <div class="right-avatar">
      <img v-if="type === 'right'" src="@/assets/svg/home/user.svg" width="64" />
    </div>
  </div>
</template>

<style lang="less" scoped>
.content-wrapper {
  display: flex;
  margin: 12px 0;

  .left-avatar,
  .right-avatar {
    width: 24px;
    margin: 0 8px;

    img {
      width: 24px;
    }
  }

  .content {
    flex: 1;
    color: #fff !important;

    :deep(.paragraph) {
      padding: 6px 12px;
      border-radius: 8px;
      font-size: 14px;
      text-align: left;
      background-color: rgba(117, 120, 127, 0.3) !important;
    }
  }

  .right-content {
    :deep(.paragraph) {
      font-size: 14px;
    }
  }
}

.result-markdown {
  flex: 1;
  overflow: auto;
  border-radius: 8px;
  background-color: rgba(117, 120, 127, 0.3) !important;

  :deep(.md-editor-preview) {
    background-color: transparent;
    color: #fff;
    font-size: 14px;
  }
}
</style>
