import { ref } from 'vue'
import type { ObjectValue } from '@/components/echarts/MqttLineChart.vue'

interface MqttMessageData {
  payload?: {
    event?: {
      readings?: Array<{
        objectValue?: Array<{
          dataTag?: string
          tag?: string
          timestamp: number
          value: number
          valueType?: string
        }>
      }>
    }
  }
}

export function useMqttDataProcessor() {
  const chartData = ref<ObjectValue[]>([])

  function processMqttMessage(message: string): ObjectValue[] {
    try {
      const data: MqttMessageData = JSON.parse(message)
      const objectValues = data?.payload?.event?.readings?.[0]?.objectValue || []

      if (!Array.isArray(objectValues) || objectValues.length === 0) {
        return []
      }

      // 按照 dataTag 分组
      const groupedByDataTag = new Map<
        string,
        Array<{ timestamp: number; value: number; valueType?: string }>
      >()

      objectValues.forEach((item) => {
        const dataTag = item.dataTag || item.tag || ''
        const timestamp = item.timestamp
        const value = item.value
        const valueType = item.valueType || 'DOUBLE'

        if (dataTag && timestamp !== undefined && value !== undefined) {
          if (!groupedByDataTag.has(dataTag)) {
            groupedByDataTag.set(dataTag, [])
          }
          groupedByDataTag.get(dataTag)!.push({
            timestamp: timestamp,
            value: value,
            valueType: valueType,
          })
        }
      })

      // 将分组后的数据转换为 ObjectValue[] 格式
      const processedData: ObjectValue[] = []
      groupedByDataTag.forEach((history, dataTag) => {
        // 按时间戳排序
        history.sort((a, b) => a.timestamp - b.timestamp)

        processedData.push({
          dataTag: dataTag,
          history: history,
          valueType: history[0]?.valueType || 'DOUBLE',
        })
      })

      return processedData
    } catch (error) {
      console.error('解析 MQTT 消息失败:', error)
      return []
    }
  }

  function updateChartData(message: string) {
    const processedData = processMqttMessage(message)
    chartData.value = processedData
  }

  function clearChartData() {
    chartData.value = []
  }

  return {
    chartData,
    updateChartData,
    clearChartData,
  }
}

