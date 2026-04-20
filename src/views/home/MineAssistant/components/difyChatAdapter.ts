import type { ChatAdapter, ChatMessage } from '@/components/chatbot';

interface DifyChatAdapterOptions {
  apiKey: string;
  apiUrl?: string;
  dbName?: string;
  user?: string;
}

/**
 * Dify 通用聊天适配器
 * 使用流式接口 /v1/chat-messages
 */
export class DifyChatAdapter implements ChatAdapter {
  private apiKey: string;
  private apiUrl: string;
  private dbName: string;
  private user: string;

  constructor(options: DifyChatAdapterOptions) {
    this.apiKey = options.apiKey;
    // 通过 Vite 代理访问，避免跨域
    this.apiUrl = options.apiUrl || '/dify-api/v1/chat-messages';
    this.dbName = options.dbName || 'root.thingmodel_edgex';
    this.user = options.user || 'paladin_shc';
  }

  async sendMessage(
    messages: ChatMessage[],
    callbacks: {
      onRetrievalResult?: () => void;
      onChunk: (chunk: string) => void;
      onComplete: () => void;
      onError: (error: string) => void;
    }
  ): Promise<void> {
    try {
      const lastUserMessage = messages.filter((m) => m.role === 'user').pop();
      if (!lastUserMessage) {
        throw new Error('没有找到用户消息');
      }

      const requestBody = {
        inputs: {
          db_name: this.dbName,
        },
        query: lastUserMessage.content,
        response_mode: 'streaming',
        conversation_id: '',
        user: this.user,
        files: [],
      };

      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error('无法获取响应流');
      }

      const decoder = new TextDecoder('utf-8');
      let buffer = '';

      // 解析 SSE 流：data: {json}\n\n
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        const sseMessages = buffer.split('\n\n');
        buffer = sseMessages.pop() || '';

        for (const raw of sseMessages) {
          const line = raw.trim();
          if (!line) continue;

          // 过滤掉没有 data 的心跳或纯事件行，例如 "event: ping"
          if (line.startsWith('event:') && !line.startsWith('data:')) {
            continue;
          }

          const dataPrefix = 'data: ';
          let jsonStr = line;
          if (jsonStr.startsWith(dataPrefix)) {
            jsonStr = jsonStr.substring(dataPrefix.length);
          }

          if (!jsonStr) continue;

          try {
            const json = JSON.parse(jsonStr) as {
              event?: string;
              answer?: string;
              message?: string;
            };

            const event = json.event;
            switch (event) {
              case 'message':
              case 'agent_message':
                // 流式文本片段
                if (json.answer) {
                  callbacks.onChunk(json.answer);
                }
                break;
              case 'message_end':
              case 'agent_message_end':
                // 流式结束
                callbacks.onComplete();
                return;
              case 'error':
                callbacks.onError(json.message || '接口返回错误');
                return;
              default:
                // 其他事件（agent_thought、workflow、ping 等）不处理
                break;
            }
          } catch (e) {
            console.warn('解析 Dify SSE JSON 失败:', jsonStr, e);
          }
        }
      }

      // 处理剩余缓冲区
      if (buffer.trim()) {
        const trimmed = buffer.trim();
        // 同样过滤掉纯 "event: xxx" 行
        if (!trimmed.startsWith('event:') || trimmed.startsWith('data:')) {
          const dataPrefix = 'data: ';
          let jsonStr = trimmed;
          if (jsonStr.startsWith(dataPrefix)) {
            jsonStr = jsonStr.substring(dataPrefix.length);
          }

          if (jsonStr) {
            try {
              const json = JSON.parse(jsonStr) as { event?: string; message?: string };
              if (json.event === 'message_end' || json.event === 'agent_message_end') {
                callbacks.onComplete();
                return;
              }
              if (json.event === 'error') {
                callbacks.onError(json.message || '接口返回错误');
                return;
              }
            } catch (e) {
              console.warn('解析 Dify 最后一个 SSE JSON 失败:', buffer, e);
            }
          }
        }
      }

      callbacks.onComplete();
    } catch (error: any) {
      console.error('Dify 聊天 API 错误:', error);
      callbacks.onError(error.message || '请求失败');
    }
  }
}

