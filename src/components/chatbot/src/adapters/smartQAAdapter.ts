import type { ChatAdapter, ChatMessage, RetrievalItem } from '../types';

/**
 * 智能问答适配器
 * 支持多轮对话的流式响应
 * API: /znwd/chat
 */
export class SmartQAAdapter implements ChatAdapter {
  private apiUrl: string;
  private userName: string;

  constructor(apiUrl: string = '/znwd/chat', userName: string = 'default_user') {
    this.apiUrl = apiUrl;
    this.userName = userName;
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
      // 构建请求体，转换消息格式
      const inputs = messages.map((msg) => ({
        role: msg.role === 'assistant' ? 'model' : msg.role,
        content: msg.content,
      }));

      const requestBody = {
        user: this.userName,
        inputs: inputs,
      };

      console.log('SmartQA 请求:', requestBody);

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

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        console.log('收到数据块，当前buffer长度:', buffer.length);

        // 处理连续的JSON对象（没有换行符分隔）
        // 使用正则匹配 {"data": "...", "is_finished": true/false}
        let startIndex = 0;
        while (startIndex < buffer.length) {
          // 找到下一个JSON对象的起始位置
          const openBrace = buffer.indexOf('{', startIndex);
          if (openBrace === -1) break;

          // 尝试找到对应的结束大括号
          let braceCount = 0;
          let endIndex = -1;
          let inString = false;
          let escapeNext = false;

          for (let i = openBrace; i < buffer.length; i++) {
            const char = buffer[i];

            if (escapeNext) {
              escapeNext = false;
              continue;
            }

            if (char === '\\') {
              escapeNext = true;
              continue;
            }

            if (char === '"') {
              inString = !inString;
              continue;
            }

            if (!inString) {
              if (char === '{') {
                braceCount++;
              } else if (char === '}') {
                braceCount--;
                if (braceCount === 0) {
                  endIndex = i;
                  break;
                }
              }
            }
          }

          // 如果找到完整的JSON对象
          if (endIndex !== -1) {
            const jsonStr = buffer.substring(openBrace, endIndex + 1);
            console.log('提取的JSON字符串:', jsonStr);

            try {
              const json = JSON.parse(jsonStr);
              console.log('解析的JSON:', json);

              if (json.data) {
                console.log('发送chunk:', json.data);
                callbacks.onChunk(json.data);
              }

              if (json.is_finished === true) {
                console.log('流式响应完成');
                callbacks.onComplete();
                return;
              }
            } catch (e) {
              console.warn('解析JSON失败:', jsonStr, e);
            }

            // 移动到下一个位置
            startIndex = endIndex + 1;
          } else {
            // 没有找到完整的JSON对象，等待更多数据
            break;
          }
        }

        // 移除已处理的部分
        buffer = buffer.substring(startIndex);
      }

      console.log('流处理结束，调用onComplete');
      callbacks.onComplete();
    } catch (error: any) {
      console.error('智能问答API错误:', error);
      callbacks.onError(error.message || '请求失败');
    }
  }
}
