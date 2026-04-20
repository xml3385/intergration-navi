<template>
  <div class="z-10 relative">
    <!-- 气泡对齐容器 -->
    <div class="mb-4 md:mb-6">
      <!-- 用户消息气泡 -->
      <div
          class="bg-[rgba(37,99,235,0.9)] text-white rounded-lg py-2 px-4 md:py-3 md:px-5 break-words relative shadow-lg transition-all inline-block max-w-full">
        <div class="mb-1 text-sm md:text-base leading-[1.6]">
          {{ message.content }}
        </div>

        <!-- 操作按钮 -->
        <div class="flex justify-end gap-2 md:gap-3 h-6 md:h-8 items-center">
          <Edit class="w-4 h-4 md:w-5 md:h-5 text-blue-200 cursor-pointer hover:text-blue-100 transition-colors"
            @click="handleEdit" />
          <Copy class="w-4 h-4 md:w-5 md:h-5 text-blue-200 cursor-pointer hover:text-blue-100 transition-colors"
            @click="handleCopy" />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { message as antMessage } from 'ant-design-vue';
import { Edit, Copy, User } from 'lucide-vue-next';
import type { ChatMessage } from '../types';

interface Props {
  message: ChatMessage;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  (e: 'edit', message: ChatMessage): void;
}>();

const handleEdit = () => {
  emit('edit', props.message);
};

const handleCopy = async () => {
  try {
    await navigator.clipboard.writeText(props.message.content);
    antMessage.success('已复制到剪贴板');
  } catch (error) {
    antMessage.error('复制失败');
  }
};
</script>


