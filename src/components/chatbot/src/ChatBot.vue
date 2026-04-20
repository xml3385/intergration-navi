<template>
  <div class="font-settings w-full h-full flex flex-col @container/chatbot bg-[rgba(0,8,10,0.25)] text-gray-100 rounded-2xl backdrop-blur-[3.39px] text-base md:text-lg">
    <!-- 欢迎页面 -->
    <Welcome v-if="messages.length === 0" @select-question="handleWelcomeQuestion" />
    <div
      v-else
      ref="messagesContainerRef"
      class="flex-1 overflow-y-auto flex flex-col items-center py-4 md:py-6"
      :class="{
        'max-h-[50%]': messages.length === 0,
      }"
      @scroll="handleScroll"
    >
      <!-- 消息列表 -->
      <div v-for="message in messages" :key="message.id" class="w-[95%] 2xl:max-w-[940px]">
        <!-- 用户消息 -->
        <div class="flex justify-end" v-if="message.role === MessageRole.USER">
          <UserChatBubble :message="message" @edit="handleEditMessage" />
        </div>

        <!-- AI消息 -->
        <div class="flex justify-start w-[99%] 2xl:max-w-[940px]" v-else>
          <AiChatBubble :message="message" @regenerate="handleRegenerateMessage" @reference-click="handleReferenceClick" />
        </div>
      </div>
    </div>

    <!-- 输入框容器 -  -->
    <div
      class="flex justify-center px-2 relative"
      :class="{
        // 欢迎页：取消默认py，添加顶部外边距
        'mt-6 md:mt-8': messages.length === 0,
        // 有消息：保留上下padding，底部加内边距（离父容器底部）
        'mb-4 md:mb-6 lg:mb-8': messages.length > 0,
      }"
    >
      <!-- 输入框 -->
      <PromptInput
        ref="promptInputRef"
        :loading="loading"
        :is-recording="isRecording"
        :models="models"
        :current-model="currentModelName"
        @start-gen="handleSendMessage"
        @stop-gen="handleStopGeneration"
        @clean-message="handleCleanMessages"
        @switch-model="handleSwitchModel"
        @toggle-recording="toggleRecording"
      />

      <div
        class="absolute bg-red-500 left-1/2 transform -translate-x-1/2 top-0 w-[95%] 2xl:w-[70%] 2xl:max-w-[940px] h-full gradient-class z-0"
      ></div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { ref, nextTick, onMounted, onUnmounted } from 'vue';
  import { message as antMessage } from 'ant-design-vue';
  import PromptInput from './components/PromptInput.vue';
  import UserChatBubble from './components/UserChatBubble.vue';
  import AiChatBubble from './components/AiChatBubble.vue';
  import Welcome from './components/Welcome.vue';
  import { MessageRole, type ChatMessage, type ModelConfig, type RetrievalItem } from './types';
  import { useVoiceRecognition } from '../useVoiceRecognition';

  interface Props {
    models: ModelConfig[];
  }

  const props = defineProps<Props>();

  const emit = defineEmits<{
    (e: 'preview-reference', item: RetrievalItem): void;
  }>();

  const loading = ref<boolean>(false);
  const messages = ref<ChatMessage[]>([]);
  const promptInputRef = ref<InstanceType<typeof PromptInput>>();
  const messagesContainerRef = ref<HTMLElement>();
  let currentModelName = ref<string>(props.models[0]?.name || '');
  let abortController: AbortController | null = null;

  // 滚动控制
  const shouldAutoScroll = ref(true);

  // 生成唯一ID
  const generateId = () => {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  };

  // 检测用户是否在滚动
  const handleScroll = () => {
    if (!messagesContainerRef.value) return;

    const container = messagesContainerRef.value;
    const isAtBottom = container.scrollHeight - container.scrollTop - container.clientHeight < 50;

    // 如果用户滚动到底部，启用自动滚动；否则禁用
    shouldAutoScroll.value = isAtBottom;
  };

  // 滚动到底部
  const scrollToBottom = (force = false) => {
    // 只有在应该自动滚动或强制滚动时才滚动
    if (!shouldAutoScroll.value && !force) return;

    nextTick(() => {
      if (messagesContainerRef.value) {
        messagesContainerRef.value.scrollTo({
          top: messagesContainerRef.value.scrollHeight,
          behavior: 'smooth',
        });
      }
    });
  };

  // 处理发送消息
  const handleSendMessage = async (prompt: string, modelName: string) => {
    if (!prompt.trim() || loading.value) {
      return;
    }

    currentModelName.value = modelName;

    // 找到对应的模型配置
    const modelConfig = props.models.find((m) => m.name === modelName);
    if (!modelConfig) {
      antMessage.error('未找到对应的模型配置');
      return;
    }

    // 添加用户消息
    const userMessage: ChatMessage = {
      id: generateId(),
      role: MessageRole.USER,
      content: prompt,
      timestamp: Date.now(),
    };
    messages.value.push(userMessage);
    shouldAutoScroll.value = true; // 发送新消息时启用自动滚动
    scrollToBottom(true);

    // 添加AI消息占位符
    const assistantMessage: ChatMessage = {
      id: generateId(),
      role: MessageRole.ASSISTANT,
      content: '',
      timestamp: Date.now(),
      loading: true,
      isRetrieving: false, // 初始为非检索状态
    };
    messages.value.push(assistantMessage);
    scrollToBottom(true);

    loading.value = true;
    abortController = new AbortController();

    const messageIndex = messages.value.length - 1;

    // 如果是 RAG 模型，设置检索状态
    if (modelName.includes('安规') || modelName.includes('规程')) {
      if (messageIndex >= 0 && messageIndex < messages.value.length) {
        messages.value[messageIndex].isRetrieving = true;
      }
    }

    try {
      await modelConfig.adapter.sendMessage(messages.value.slice(0, -1), {
        onRetrievalResult: (items: RetrievalItem[]) => {
          // 接收到RAG检索结果
          if (messageIndex >= 0 && messageIndex < messages.value.length) {
            messages.value[messageIndex].retrievalItems = items;
            messages.value[messageIndex].isRetrieving = false; // 检索完成
            scrollToBottom();
          }
        },
        onChunk: (chunk: string) => {
          // 接收到流式响应片段
          if (messageIndex >= 0 && messageIndex < messages.value.length) {
            messages.value[messageIndex].content += chunk;
            messages.value[messageIndex].loading = false;
            scrollToBottom();
          }
        },
        onComplete: () => {
          // 流式响应完成
          loading.value = false;
          if (messageIndex >= 0 && messageIndex < messages.value.length) {
            messages.value[messageIndex].loading = false;
          }
          scrollToBottom();
        },
        onError: (error: string) => {
          // 发生错误
          loading.value = false;
          if (messageIndex >= 0 && messageIndex < messages.value.length) {
            messages.value[messageIndex].content = '抱歉，发生了错误：' + error;
            messages.value[messageIndex].loading = false;
            messages.value[messageIndex].isRetrieving = false; // 停止检索状态
          }
          antMessage.error('发送消息失败：' + error);
          scrollToBottom();
        },
      });
    } catch (error: any) {
      console.error('发送消息错误:', error);
      loading.value = false;
      if (messageIndex >= 0 && messageIndex < messages.value.length) {
        messages.value[messageIndex].content = '抱歉，发生了错误，请稍后重试。';
        messages.value[messageIndex].loading = false;
        messages.value[messageIndex].isRetrieving = false; // 停止检索状态
      }
      antMessage.error(error.message || '发送消息失败');
      scrollToBottom();
    }
  };

  // 处理停止生成
  const handleStopGeneration = () => {
    if (abortController) {
      abortController.abort();
      abortController = null;
    }
    loading.value = false;

    // 停止当前正在加载的消息
    const lastMessage = messages.value[messages.value.length - 1];
    if (lastMessage && lastMessage.loading) {
      lastMessage.loading = false;
      if (!lastMessage.content) {
        lastMessage.content = '已停止生成';
      }
    }
  };

  // 处理清空消息
  const handleCleanMessages = () => {
    messages.value = [];
  };

  // 处理编辑消息
  const handleEditMessage = (_message: ChatMessage) => {
    // TODO: 实现编辑功能 调用 PromptInput.vue 的 changePrompt
    if (promptInputRef.value) {
      promptInputRef.value.changePrompt(_message.content);
    }
  };

  // 处理重新生成
  const handleRegenerateMessage = (message: ChatMessage) => {
    // 找到该消息的索引
    const messageIndex = messages.value.findIndex((m) => m.id === message.id);
    if (messageIndex === -1) return;

    // 找到该消息之前的最后一个用户消息
    let userMessageIndex = -1;
    for (let i = messageIndex - 1; i >= 0; i--) {
      if (messages.value[i].role === MessageRole.USER) {
        userMessageIndex = i;
        break;
      }
    }

    if (userMessageIndex === -1) {
      antMessage.error('未找到对应的用户消息');
      return;
    }

    // 删除从该AI消息开始的所有消息
    messages.value = messages.value.slice(0, messageIndex);

    // 重新发送用户消息
    const userMessage = messages.value[userMessageIndex];
    handleSendMessage(userMessage.content, currentModelName.value);
  };

  // 处理参考文档点击
  const handleReferenceClick = (item: RetrievalItem) => {
    emit('preview-reference', item);
  };

  // 处理欢迎页面问题选择
  const handleWelcomeQuestion = (content: string) => {
    handleSendMessage(content, currentModelName.value);
  };

  // 处理模型切换
  const handleSwitchModel = (modelName: string) => {
    currentModelName.value = modelName;
  };

   // 语音识别
  const {
    isRecording,
    toggleRecording,
    cleanup: cleanupVoiceRecognition,
  } = useVoiceRecognition({
    onTextUpdate: (text: string) => {
      if (promptInputRef.value) {
        promptInputRef.value.changePrompt(text);
      }
    },
  });

  onUnmounted(() => {
    cleanupVoiceRecognition();
  });

  onMounted(() => {
    shouldAutoScroll.value = true;
  });
</script>

<style lang="less" scoped>
  .gradient-class {
    border-radius: 16px;
    opacity: 1;
    background: linear-gradient(270deg, rgba(127, 29, 255, 0.4) 0%, rgba(0, 60, 255, 0.4) 50%, rgba(0, 212, 255, 0.4) 100%);
    filter: blur(60px);
  }
  .font-settings {
    font-family: HarmonyOS Sans SC;
  }
  /* 滚动条样式 - 暗色系 */
  ::-webkit-scrollbar {
    width: 6px;
  }

  ::-webkit-scrollbar-track {
    background: #2a2a2a;
  }

  ::-webkit-scrollbar-thumb {
    background: #555;
    border-radius: 3px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: #666;
  }
</style>

