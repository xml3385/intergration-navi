import chatBot from './src/ChatBot.vue';

export const ChatBot = chatBot;

// 导出适配器
export { SmartQAAdapter, RAGQueryAdapter } from './src/adapters';

// 导出类型
export type { ChatAdapter, ChatMessage, MessageRole, ModelConfig, RetrievalItem } from './src/types';
