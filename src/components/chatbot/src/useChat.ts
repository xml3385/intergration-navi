import { ref } from 'vue';
import { ChatMessage, UserInfo } from './types';

export function useChat() {
  // 状态
  const messages = ref<ChatMessage[]>([]);
  const isLoading = ref(false);
  const currentUser = ref<UserInfo>({
    id: 'user-1',
    name: 'User',
    avatar: '', // 可以设置默认头像或留空
  });
  const botInfo = ref<UserInfo>({
    id: 'bot-1',
    name: 'AI Assistant',
    avatar: '', // 可以设置默认头像或留空
  });

  // Actions
  function addMessage(message: ChatMessage) {
    messages.value.push(message);
  }

  function setLoading(loading: boolean) {
    isLoading.value = loading;
  }

  function clearHistory() {
    messages.value = [];
  }

  return {
    messages,
    isLoading,
    currentUser,
    botInfo,
    addMessage,
    setLoading,
    clearHistory,
  };
}
