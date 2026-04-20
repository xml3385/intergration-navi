<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
  import { ref, onMounted } from 'vue';
  import { getPresetQuestions, type PresetQuestion } from '../utils';
  import { MessageSquare, RefreshCw } from 'lucide-vue-next';

  const emit = defineEmits<{
    (e: 'select-question', content: string): void;
  }>();

  const questions = ref<PresetQuestion[]>([]);
  const isLoading = ref(true);

  const fetchQuestions = async (excludeIds: number[] = []) => {
    isLoading.value = true;
    try {
      questions.value = await getPresetQuestions(excludeIds);
    } catch (error) {
      console.error('Failed to fetch preset questions:', error);
      questions.value = [];
    } finally {
      isLoading.value = false;
    }
  };

  onMounted(() => {
    void fetchQuestions();
  });

  const handleQuestionClick = (content: string) => {
    emit('select-question', content);
  };
</script>

<template>
  <div class="m-auto flex flex-col items-center gap-4 justify-end h-1/2 text-center my-4 mt-8 w-[90%] w:2xl-[70%] 2xl:max-w-[940px] @container/welcome">
    <div class="w-full max-w-2xl">
      <div class="flex items-center justify-between my-2">
        <div class="text-base font-semibold text-left flex items-center justify-center gap-2 text-gray-100">
          <MessageSquare class="w-5 h-5" />
          可能想问？
        </div>
        <div
          class="px-3 py-1 rounded-full hover:bg-[rgba(255,255,255,0.1)] text-base text-gray-300 hover:text-gray-100 flex items-center gap-2 transition-colors cursor-pointer"
          @click="fetchQuestions(questions.map((q) => q.id))"
          :disabled="isLoading"
        >
          <RefreshCw class="w-4 h-4" />
          换一组
        </div>
      </div>

      <Transition
        mode="out-in"
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 translate-y-2"
      >
        <div v-if="!isLoading" class="grid grid-cols-2 gap-3">
          <div
            v-for="q in questions"
            :key="q.id"
            @click="handleQuestionClick(q.content)"
            class="h-24 flex flex-col items-center justify-center gap-2 p-3 hover:bg-[rgba(255,255,255,0.15)] border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.05)] text-gray-100 rounded-xl text-center cursor-pointer transition-all hover:border-[rgba(255,255,255,0.2)] hover:shadow-lg"
          >
            <span class="text-base font-bold text-center w-full text-gray-100">{{ q.category }}</span>
            <span class="text-base leading-snug text-gray-200">{{ q.content }}</span>
          </div>
        </div>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
  @keyframes float {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-10px);
    }
  }

  .animate-float {
    animation: float 4s ease-in-out infinite;
  }
</style>

