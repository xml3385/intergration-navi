import type { ChatAdapter, ChatMessage, RetrievalItem } from '../types';

/**
 * RAG安规查询适配器
 * 支持法律法规检索和智能回复（暂不支持多轮对话）
 * API: http://192.168.0.164:10050/generate_reply
 */
export class RAGQueryAdapter implements ChatAdapter {
  private apiUrl: string;

  constructor(apiUrl: string = '/kkjy/generate_reply') {
    this.apiUrl = apiUrl;
  }

  async sendMessage(
    messages: ChatMessage[],
    callbacks: {
      onRetrievalResult?: (items: RetrievalItem[]) => void;
      onChunk: (chunk: string) => void;
      onComplete: () => void;
      onError: (error: string) => void;
    }
  ): Promise<void> {
    try {
      // 只取最后一个用户消息（不支持多轮对话）
      const lastUserMessage = messages.filter((m) => m.role === 'user').pop();
      if (!lastUserMessage) {
        throw new Error('没有找到用户消息');
      }

      const requestBody = {
        query: lastUserMessage.content,
        top_k: 5,
      };

      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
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

      const decoder = new TextDecoder();
      let buffer = '';
      let hasReceivedRetrievalResult = false;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        // SSE格式：data: {json}\n\n
        const messages = buffer.split('\n\n');
        buffer = messages.pop() || ''; // 保留最后一个不完整的消息

        for (const message of messages) {
          if (!message.trim()) continue;

          // 移除 "data: " 前缀
          const dataPrefix = 'data: ';
          let jsonStr = message.trim();
          if (jsonStr.startsWith(dataPrefix)) {
            jsonStr = jsonStr.substring(dataPrefix.length);
          }

          if (!jsonStr) continue;

          try {
            const json = JSON.parse(jsonStr);

            switch (json.type) {
              case 'result':
                // 第一步：接收检索结果
                if (json.data?.retrieval_items && callbacks.onRetrievalResult) {
                  const items: RetrievalItem[] = json.data.retrieval_items.map((item: any) => ({
                    page_content: item.page_content || '',
                    law_file: item.law_file || '',
                    clause: item.clause || '',
                    rank: item.rank || '',
                    page_num: item.page_num || 0,
                    rerank_score: item.rerank_score,
                  }));
                  callbacks.onRetrievalResult(items);
                  hasReceivedRetrievalResult = true;
                }
                break;

              case 'response':
                // 第二步：接收AI回复片段
                if (json.data) {
                  callbacks.onChunk(json.data);
                }
                break;

              case 'end':
                // 第三步：流式传输结束
                callbacks.onComplete();
                return;
            }
          } catch (e) {
            console.warn('解析SSE JSON失败:', jsonStr, e);
          }
        }
      }

      // 处理剩余的缓冲区
      if (buffer.trim()) {
        const dataPrefix = 'data: ';
        let jsonStr = buffer.trim();
        if (jsonStr.startsWith(dataPrefix)) {
          jsonStr = jsonStr.substring(dataPrefix.length);
        }

        if (jsonStr) {
          try {
            const json = JSON.parse(jsonStr);
            if (json.type === 'end') {
              callbacks.onComplete();
              return;
            }
          } catch (e) {
            console.warn('解析最后的SSE JSON失败:', buffer, e);
          }
        }
      }

      callbacks.onComplete();
    } catch (error: any) {
      console.error('RAG查询API错误:', error);
      callbacks.onError(error.message || '请求失败');
    }
  }
}
