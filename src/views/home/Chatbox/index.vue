<script lang="ts" setup>
import { ref, watch } from 'vue'
import axios from 'axios'
import Recorder from 'js-audio-recorder'
import { useElementBounding, useWindowSize } from '@vueuse/core'
import { getChatContent } from '@/api/chat'
import Content from './Content.vue'
import VoiceAnimation from './VoiceAnimation.vue'
import { ChatLineRound } from '@element-plus/icons-vue'
import { usePosition } from '@/store/usePosition'

const positionStore = usePosition()
const chatStacks = ref<
  {
    type: 'left' | 'right'
    htmlContent: string
  }[]
>([])
const inputValue = ref('')
const speaking = ref(false)
const recorder = new Recorder({
  sampleBits: 16, // 采样位数，支持 8 或 16，默认是16
  sampleRate: 16000, // 采样率，支持 11025、16000、22050、24000、44100、48000，根据浏览器默认值，我的chrome是48000
  numChannels: 1, // 声道，支持 1 或 2， 默认是1
  compiling: false, // 是否边录边转换，默认是false
})
const scrollbarRef = ref()
const innerScrollRef = ref()
const { height } = useElementBounding(innerScrollRef)
const { width } = useWindowSize()
let isDragging = false
let startX = 0
let startY = 0
let startPositionX = 0
let startPositionY = 0

let lastAudioTime: any

const begin = () => {
  speaking.value = !speaking.value
  inputValue.value = ''
  //开始录音
  if (speaking.value) {
    Recorder.getPermission().then(
      () => {
        console.log('开始录音')
        recorder.start() // 开始录音
        lastAudioTime = Date.now()

        // 监听音频数据流，更新lastAudioTime
        recorder.onprogress = (buffers) => {
          const isAudioValid = checkAudioLevel(buffers)
          if (isAudioValid) {
            lastAudioTime = Date.now()
          }
          if (Date.now() - lastAudioTime > 3000) {
            ///3s内无输入
            speaking.value = false
          }
        }
      },
      (error) => {
        console.log(`${error.name} : ${error.message}`)
      },
    )
  } else {
    //关录音
    recorder.stop()
    var wavBlob = recorder.getWAVBlob()
    var formData = new FormData()
    formData.append('audio', wavBlob, 'recording.wav')
    axios
      .post('http://111.202.232.70:33002/asr', formData)
      .then((res) => {
        console.log('语音识别结果:', res.data.result)
        inputValue.value = res.data.result
      })
      .catch((err) => {
        console.error('语音识别错误:', err)
      })
  }
}

function checkAudioLevel(buffers: any) {
  if (buffers.vol < 10) return false
  else return true
}

watch(speaking, (newValue) => {
  if (!newValue) {
    // 当speaking变为false时，停止录音
    recorder.stop()
    var wavBlob = recorder.getWAVBlob()
    var formData = new FormData()
    formData.append('audio', wavBlob, 'recording.wav')
    axios
      .post('http://111.202.232.70:33002/asr', formData)
      .then((res) => {
        console.log('语音识别结果:', res.data.result)
        inputValue.value = res.data.result
      })
      .catch((err) => {
        console.error('语音识别错误:', err)
      })
  }
})

async function enterChat() {
  if (!inputValue.value) return
  chatStacks.value.push({
    type: 'right',
    htmlContent: inputValue.value,
  })
  const query = inputValue.value as string
  inputValue.value = ''
  await queryChatModel(query)
}

async function queryChatModel(query: string) {
  chatStacks.value.push({
    type: 'left',
    htmlContent: '思考中...',
  })

  try {
    const reader = await getChatContent(query, [])
    chatStacks.value.pop()
    chatStacks.value.push({
      type: 'left',
      htmlContent: '',
    })
    for await (const chunk of reader.iterateResponse()) {
      const lastMessage = chatStacks.value[chatStacks.value.length - 1]
      lastMessage.htmlContent += chunk
    }
  } catch (err) {
    chatStacks.value.pop()
    chatStacks.value.push({
      type: 'left',
      htmlContent: '网络错误, 请重试',
    })
  } finally {
    console.log('请求结束')
  }
}

watch(height, () => {
  if (height.value > 500) {
    scrollbarRef.value.setScrollTop(height.value - 500 + 10)
  }
})

// 鼠标事件处理
const handleMouseDown = (e: MouseEvent) => {
  e.preventDefault()
  startDrag(e.clientX, e.clientY)
}

const handleMouseMove = (e: MouseEvent) => {
  if (!isDragging) return
  moveAt(e.clientX, e.clientY)
}

const handleMouseUp = () => {
  endDrag()
}

// 触摸事件处理
const handleTouchStart = (e: TouchEvent) => {
  e.preventDefault()
  const touch = e.touches[0]
  startDrag(touch.clientX, touch.clientY)
}

const handleTouchMove = (e: TouchEvent) => {
  if (!isDragging) return
  const touch = e.touches[0]
  moveAt(touch.clientX, touch.clientY)
}

const handleTouchEnd = () => {
  endDrag()
}

// 通用拖拽逻辑
const startDrag = (clientX: number, clientY: number) => {
  isDragging = true
  startX = clientX
  startY = clientY
  startPositionX = Number(positionStore.chatboxPosition.x) || 60
  startPositionY = Number(positionStore.chatboxPosition.y) || 10

  document.addEventListener('mousemove', handleMouseMove)
  document.addEventListener('mouseup', handleMouseUp)
  document.addEventListener('touchmove', handleTouchMove)
  document.addEventListener('touchend', handleTouchEnd)
}

const moveAt = (clientX: number, clientY: number) => {
  const deltaX = clientX - startX
  const deltaY = clientY - startY

  const containerWidth = document.documentElement.clientWidth
  const containerHeight = document.documentElement.clientHeight

  let newX = Number(startPositionX) + (deltaX / containerWidth) * 100
  let newY = Number(startPositionY) + (deltaY / containerHeight) * 100

  newX = Math.max(0, Math.min(newX, 100))
  newY = Math.max(0, Math.min(newY, 100))

  positionStore.setChatboxPosition({
    x: Number(newX),
    y: Number(newY)
  })
}

const endDrag = () => {
  isDragging = false
  document.removeEventListener('mousemove', handleMouseMove)
  document.removeEventListener('mouseup', handleMouseUp)
  document.removeEventListener('touchmove', handleTouchMove)
  document.removeEventListener('touchend', handleTouchEnd)
}
</script>

<template>
  <div
    class="chatbox-wrapper"
    :style="{ left: `${positionStore.chatboxPosition.x}%`, top: `${positionStore.chatboxPosition.y}%` }">
    <div 
      class="image" 
      @mousedown="handleMouseDown"
      @touchstart="handleTouchStart">
      <img src="@/assets/images/logos/sunstone/1946.png" width="180" />
    </div>
    <div class="chatbox">
      <div class="content">
        <el-scrollbar ref="scrollbarRef" max-height="500">
          <div ref="innerScrollRef" class="chat-content">
            <Content
              class="chat-item"
              v-for="(item, index) in chatStacks"
              :key="index"
              :type="item.type"
              :htmlContent="item.htmlContent"></Content>
          </div>
        </el-scrollbar>
      </div>

      <div class="voice-input" style="width: 100%; display: flex; justify-content: space-between">
        <el-input
          style="width: 80%; height: 40px; background: rgba(0, 0, 0, 0); border-radius: 4px"
          v-model="inputValue"
          placeholder="请输入..."
          @keyup.enter="enterChat"
          size="default">
          <!-- <template #suffix>
          <el-icon style="color: #f56c6c" @click="begin" v-if="speaking"><Microphone /></el-icon>
          <el-icon @click="begin" v-else><Microphone /></el-icon>
        </template> -->
        </el-input>

        <el-button type="primary" style="width: 15%; height: 40px" @click="enterChat">
          <el-icon :size="22"><ChatLineRound /></el-icon>
        </el-button>
      </div>
    </div>
  </div>

  <VoiceAnimation v-model:visible="speaking" />
</template>

<style lang="less" scoped>
.chatbox-wrapper {
  position: absolute;
  z-index: 10000;
  padding: 32px 14px 12px;
  border-radius: 8px;
  background: rgba(25, 25, 25, 0.5);
  backdrop-filter: blur(5px);
  pointer-events: auto;
  .image {
    position: absolute;
    top: -28px;
    left: 12px;
    cursor: move;
    user-select: none;
  }
}

.content {
  width: 300px;
  height: 500px;
  border-radius: 8px;
  box-sizing: border-box;
  border: 1px solid #72a1d9;
  overflow: hidden;
  background: rgba(85, 85, 85, 0.3);
  backdrop-filter: blur(5px);
}

.chat-item {
  padding: 5px 0;
}

.voice-input {
  margin-top: 12px;
}

:deep(.el-input__inner) {
  font-size: 14px;
  height: 100%;
}
:deep(.el-icon) {
  font-size: 16px;
}
:deep(.el-input--large .el-input__wrapper) {
  background: rgba(0, 0, 0, 0.1);
}
:deep(.el-input__inner) {
  color: #fff;
}
:deep(div.github-theme p) {
  margin-bottom: 0;
}
</style>
