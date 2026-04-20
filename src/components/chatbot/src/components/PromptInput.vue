<template>
  <div
    class="w-[95%] 2xl:max-w-[940px] rounded-lg bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] shadow-md p-2 md:p-3 flex flex-col justify-between h-[112px] md:h-[140px] relative z-10 transition-all"
  >
    <!-- prompt 输入框 -->
    <textarea
      ref="textareaRef"
      class="block w-full overflow-y-auto resize-none bg-transparent text-gray-100 placeholder:text-gray-400 text-sm md:text-base"
      style="max-height: 6rem; min-height: 2.5rem"
      placeholder="搜资料、查规则、找答案"
      :value="prompt"
      @input="handleInput"
      @keydown="handleKeyDown"
    ></textarea>
    <!-- 按钮栏 -->
    <div class="w-full flex justify-between items-center">
      <!-- 左侧按钮栏 -->
      <div class="flex items-center space-x-2">
        <!-- 模型选择器 -->
        <div v-if="models && models.length > 1" class="border border-[rgba(255,255,255,0.1)] rounded-md p-1 text-sm md:text-base relative select-none bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.1)] transition-all">
          <div class="flex justify-center items-center px-2 cursor-pointer text-gray-200" @click="toggleModelSelectorVisible">
            <span>{{ props.currentModel || (models && models.length > 0 ? models[0].name : '') }}</span>
            <ChevronDown :class="modelSelectorVisible ? '' : 'rotate-180'" class="w-4 h-4 md:w-5 md:h-5 transition duration-300 ease-in-out text-gray-300" />
          </div>
          <div
            v-show="modelSelectorVisible"
            class="absolute top-0 -translate-y-full left-0 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-md shadow-md z-10 w-56 md:w-64 flex flex-col space-y-1 p-1"
          >
            <div
              class="cursor-pointer hover:bg-[rgba(255,255,255,0.15)] px-2 py-1 rounded transition-colors"
              v-for="model in models"
              :key="model.name"
              :value="model"
              @click="switchModel(model.name)"
            >
              <div class="text-xs md:text-sm text-gray-100">{{ model.name }}</div>
              <div class="text-xs text-gray-300">{{ model.introduction }}</div>
            </div>
          </div>
        </div>
      </div>
      <!-- 右侧按钮栏 -->
      <div class="flex items-center space-x-2">
        <button
          class="group flex items-center justify-center cursor-pointer bg-[rgba(255,255,255,0.1)] text-gray-300 border-none rounded-full w-6 h-6 md:w-8 md:h-8 relative transition duration-300 ease-in-out hover:bg-[rgba(255,255,255,0.2)] hover:text-gray-100"
          @click="emit('clean-message')"
        >
          <BrushCleaning class="w-4 h-4 md:w-5 md:h-5" />
        </button>
        <button
          class="group flex items-center justify-center cursor-pointer bg-[rgba(255,255,255,0.1)] text-gray-300 border-none rounded-full w-6 h-6 md:w-8 md:h-8 relative transition duration-300 ease-in-out hover:bg-[rgba(255,255,255,0.2)] hover:text-gray-100"
          :class="{ '!bg-red-600/30 !text-red-300 hover:!bg-red-600/40 hover:!text-red-200': props.isRecording }"
          @click="emit('toggle-recording')"
          :title="props.isRecording ? '停止录音' : '开始录音'"
        >
          <Square v-if="props.isRecording" class="w-4 h-4 md:w-5 md:h-5" fill="currentColor" />
          <Mic v-else class="w-4 h-4 md:w-5 md:h-5" />
        </button>
        <button
          class="group flex items-center justify-center cursor-pointer bg-[rgba(37,99,235,0.9)] text-white border-none rounded-full w-6 h-6 md:w-8 md:h-8 relative transition duration-300 ease-in-out hover:bg-[rgba(37,99,235,1)] hover:text-gray-100"
          @click="loading ? emit('stop-gen') : sendMessage()"
        >
          <ArrowUp v-if="!loading" class="w-4 h-4 md:w-5 md:h-5" />
          <SquarePause v-else class="w-4 h-4 md:w-5 md:h-5" />
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { ref, nextTick } from 'vue';
  import { ArrowUp, SquarePause, BrushCleaning, ChevronDown, Mic, Square } from 'lucide-vue-next';
  interface Props {
    loading: boolean;
    isRecording?: boolean;
    models?: Array<{ name: string; introduction: string }>;
    currentModel?: string;
  }
  const props = defineProps<Props>();

  const emit = defineEmits<{
    (e: 'start-gen', prompt: string, modelName: string): void;
    (e: 'stop-gen'): void;
    (e: 'clean-message'): void;
    (e: 'switch-model', modelName: string): void;
    (e: 'toggle-recording'): void;
  }>();

  const prompt = ref<string>('');
  const textareaRef = ref<HTMLTextAreaElement>();

  const modelSelectorVisible = ref<boolean>(false);
  const toggleModelSelectorVisible = () => {
    modelSelectorVisible.value = !modelSelectorVisible.value;
  };

  const switchModel = (model: string) => {
    emit('switch-model', model);
    modelSelectorVisible.value = false;
  };

  // 发送消息
  const sendMessage = () => {
    if (!prompt.value.trim() || props.loading) {
      return;
    }
    const modelName = props.currentModel || (props.models && props.models.length > 0 ? props.models[0].name : '');
    emit('start-gen', prompt.value.trim(), modelName);
    prompt.value = '';
    if (textareaRef.value) {
      textareaRef.value.style.height = 'auto';
    }
  };

  // 自动调整 textarea 高度
  const adjustTextareaHeight = () => {
    if (textareaRef.value) {
      textareaRef.value.style.height = 'auto';
      textareaRef.value.style.height = textareaRef.value.scrollHeight + 'px';
    }
  };

  // 处理输入事件
  const handleInput = (e: Event) => {
    const target = e.target as HTMLTextAreaElement;
    prompt.value = target.value;
    adjustTextareaHeight();
  };

  // 处理键盘事件
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // 外部调用,修改 prompt 内容
  const changePrompt = (newPrompt: string) => {
    prompt.value = newPrompt;
    nextTick(() => {
      adjustTextareaHeight();
    });
  };

  defineExpose({
    changePrompt,
  });
</script>

