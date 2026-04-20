export enum MessageRole {
  USER = 'user',
  ASSISTANT = 'assistant',
  MODEL = 'model',
  SYSTEM = 'system',
}

export interface MessageAction {
  label: string;
  handlerKey: string; // 对应父组件监听的事件名
  payload: any; // 传递给父组件的数据，例如 PDF URL
  type?: 'primary' | 'default' | 'link';
}

/**
 * RAG检索结果项
 */
export interface RetrievalItem {
  /** 法律条文内容 */
  page_content: string;
  /** 法律文件名 */
  law_file: string;
  /** 条款号 */
  clause: string;
  /** 法律层级 */
  rank: string;
  /** 页码 */
  page_num: number;
  /** 重排序分数 */
  rerank_score?: number;
}

export interface Rag {
  sourceUrl: string;
  title?: string;
  location?: string; // 在文档中的位置描述
  snippet?: string; // 引用的内容片段
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: number;
  // 高级特性字段
  loading?: boolean; // 是否正在生成
  isRetrieving?: boolean; // 是否正在检索（RAG）
  // RAG 或 附件相关
  rags?: Rag[]; // 图片或文件地址
  /** RAG检索结果（可选） */
  retrievalItems?: RetrievalItem[];
}

export interface UserInfo {
  id: string;
  name: string;
  avatar: string;
}

/**
 * 聊天API适配器接口
 */
export interface ChatAdapter {
  /**
   * 发送消息
   * @param messages 历史消息列表
   * @param callbacks 回调函数
   */
  sendMessage(
    messages: ChatMessage[],
    callbacks: {
      /** 接收到RAG检索结果 */
      onRetrievalResult?: (items: RetrievalItem[]) => void;
      /** 接收到流式响应片段 */
      onChunk: (chunk: string) => void;
      /** 流式响应完成 */
      onComplete: () => void;
      /** 发生错误 */
      onError: (error: string) => void;
    }
  ): Promise<void>;
}

/**
 * 模型配置
 */
export interface ModelConfig {
  /** 模型名称 */
  name: string;
  /** 模型介绍 */
  introduction: string;
  /** 对应的适配器 */
  adapter: ChatAdapter;
}
