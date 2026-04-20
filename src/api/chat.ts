export async function getChatContent(message: string, historyList: string[]) {
  const payload = {
    query: message,
    histroy: [],
  }

  const response = await fetch(
    'http://111.202.232.70:33002/ccteg-baitong-biz/biz/api/intelligent_qa_chat_stream',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOjIzNjcsInN1YiI6InRlbXAwMzIwNzU1Y2UzNzYiLCJpYXQiOjE3MzU2Mjk1MDMsImV4cCI6MTc2NzE2NTUwM30.H1R10cekJsuodraqdseK-XC_7oiV4r4ESJqpCQ1r4iI`,
      },
      body: JSON.stringify(payload),
    }
  )

  const reader = response.body?.getReader()
  if (!reader) {
    throw new Error('No reader available')
  }

  const decoder = new TextDecoder()
  return {
    async *iterateResponse() {
      try {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          const chunk = decoder.decode(value, { stream: true })
          yield chunk
        }
      } finally {
        reader.releaseLock()
      }
    },
  }
}