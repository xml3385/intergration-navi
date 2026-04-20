import { ref, onUnmounted } from 'vue'
import mqtt from 'mqtt'

export interface MqttConfig {
  host: string
  port: number
  path: string
  clientId?: string
  protocolVersion?: 5 | 4
  username?: string
  password?: string
  reconnectPeriod?: number
  connectTimeout?: number
  useNginx?: boolean // 是否使用 nginx 代理模式
  nginxHost?: string // nginx 代理域名
  nginxPort?: number // nginx 代理端口
  nginxPath?: string // nginx 代理路径
  useSSL?: boolean // 是否使用 SSL (wss://)
}

export interface MqttMessage {
  topic: string
  payload: string
  time: string
}

export function useMqtt(config: MqttConfig) {
  // MQTT 客户端实例
  const mqttClient = ref<any>(null)
  
  // 连接状态
  const isConnected = ref(false)
  const statusText = ref('未连接')
  
  // 消息列表
  const messages = ref<MqttMessage[]>([])
  
  // 已订阅的主题列表
  const subscribedTopics = ref<string[]>([])

  // 消息回调函数
  let messageCallback: ((topic: string, message: Buffer) => void) | null = null

  /**
   * 连接 MQTT 服务器
   */
  const connect = () => {
    statusText.value = '连接中...'
    
    // 根据是否使用 nginx 代理模式构建不同的 URL
    let url: string
    if (config.useNginx) {
      // nginx 代理模式
      let protocol: string
      let host: string
      let port: string | number
      let path: string
      
      // 确定协议
      if (config.useSSL !== undefined) {
        // 如果明确指定了 SSL 配置
        protocol = config.useSSL ? 'wss:' : 'ws:'
      } else {
        // 否则根据当前页面协议自动判断
        protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:'
      }
      
      // 确定主机
      if (config.nginxHost) {
        // 如果指定了 nginx 主机，使用指定的主机
        host = config.nginxHost
      } else {
        // 否则使用当前页面的主机
        host = window.location.hostname
      }
      
      // 确定端口
      if (config.nginxPort) {
        // 如果指定了 nginx 端口，使用指定的端口
        port = config.nginxPort
      } else {
        // 否则使用当前页面的端口（如果有）
        port = window.location.port || ''
      }
      
      // 确定路径
      path = config.nginxPath || config.path || '/mqtt'
      
      // 构建完整 URL
      if (port) {
        url = `${protocol}//${host}:${port}${path}`
      } else {
        url = `${protocol}//${host}${path}`
      }
      
      console.log('使用 Nginx 代理模式连接 MQTT')
    } else {
      // 直连模式：使用配置的 host 和 port
      url = `ws://${config.host}:${config.port}${config.path}`
      console.log('使用直连模式连接 MQTT')
    }
    
    const options: any = {
      clientId: config.clientId || `mqtt_client_${Math.random().toString(16).substring(2, 8)}`,
      protocolVersion: config.protocolVersion || 5,
      clean: true,
      reconnectPeriod: config.reconnectPeriod || 3000,
      connectTimeout: config.connectTimeout || 30000
    }
    
    if (config.username) {
      options.username = config.username
    }
    if (config.password) {
      options.password = config.password
    }
    
    console.log('正在连接到 MQTT:', url, options)
    
    mqttClient.value = mqtt.connect(url, options)
    
    mqttClient.value.on('connect', () => {
      console.log('MQTT 连接成功!')
      isConnected.value = true
      statusText.value = '已连接'
    })
    
    mqttClient.value.on('error', (error: any) => {
      console.error('MQTT 连接错误:', error)
      statusText.value = '连接错误: ' + error.message
    })
    
    mqttClient.value.on('reconnect', () => {
      console.log('MQTT 正在重新连接...')
      statusText.value = '重新连接中...'
    })
    
    mqttClient.value.on('disconnect', () => {
      console.log('MQTT 已断开连接')
      isConnected.value = false
      statusText.value = '未连接'
    })
    
    mqttClient.value.on('message', (topic: string, message: Buffer) => {
      const messageStr = message.toString()
      
      // 添加到消息列表
      messages.value.unshift({
        topic,
        payload: messageStr,
        time: new Date().toLocaleTimeString()
      })
      
      // 如果设置了回调函数，则调用
      if (messageCallback) {
        messageCallback(topic, message)
      }
    })
  }

  /**
   * 断开 MQTT 连接
   */
  const disconnect = () => {
    if (mqttClient.value) {
      mqttClient.value.end()
      mqttClient.value = null
      isConnected.value = false
      statusText.value = '未连接'
      subscribedTopics.value = []
    }
  }

  /**
   * 订阅主题
   * @param topic 主题名称
   * @param qos QoS 等级 (0, 1, 2)
   */
  const subscribe = (topic: string, qos: number = 0) => {
    if (!mqttClient.value || !isConnected.value) {
      console.warn('MQTT 未连接，无法订阅')
      return false
    }
    
    mqttClient.value.subscribe(topic, { qos }, (err: any) => {
      if (err) {
        console.error('订阅失败:', err)
        return false
      } else {
        console.log('订阅成功:', topic)
        if (!subscribedTopics.value.includes(topic)) {
          subscribedTopics.value.push(topic)
        }
        return true
      }
    })
    
    return true
  }

  /**
   * 取消订阅主题
   * @param topic 主题名称
   */
  const unsubscribe = (topic: string) => {
    if (!mqttClient.value) {
      console.warn('MQTT 未连接，无法取消订阅')
      return false
    }
    
    mqttClient.value.unsubscribe(topic, (err: any) => {
      if (err) {
        console.error('取消订阅失败:', err)
        return false
      } else {
        console.log('取消订阅成功:', topic)
        subscribedTopics.value = subscribedTopics.value.filter(t => t !== topic)
        return true
      }
    })
    
    return true
  }

  /**
   * 发布消息
   * @param topic 主题名称
   * @param payload 消息内容
   * @param qos QoS 等级 (0, 1, 2)
   */
  const publish = (topic: string, payload: string, qos: number = 0) => {
    if (!mqttClient.value || !isConnected.value) {
      console.warn('MQTT 未连接，无法发布')
      return false
    }
    
    mqttClient.value.publish(topic, payload, { qos }, (err: any) => {
      if (err) {
        console.error('发布失败:', err)
        return false
      } else {
        console.log('发布成功:', topic, payload)
        return true
      }
    })
    
    return true
  }

  /**
   * 设置消息回调函数
   * @param callback 回调函数
   */
  const onMessage = (callback: (topic: string, message: Buffer) => void) => {
    messageCallback = callback
  }

  /**
   * 清空消息列表
   */
  const clearMessages = () => {
    messages.value = []
  }

  // 组件卸载时自动断开连接
  onUnmounted(() => {
    disconnect()
  })

  return {
    // 状态
    mqttClient,
    isConnected,
    statusText,
    messages,
    subscribedTopics,
    
    // 方法
    connect,
    disconnect,
    subscribe,
    unsubscribe,
    publish,
    onMessage,
    clearMessages
  }
}

