<template>
  <div class="voice-animation" v-if="visible" @click="handleClick">
    <div class="voice-animation-content" @click.stop>
      <div class="microphone-icon">
        <div class="pulse-ring"></div>
        <i class="fas fa-microphone"></i>
      </div>
      <div class="voice-waves">
        <div class="wave"></div>
        <div class="wave"></div>
        <div class="wave"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  visible: boolean
}>()

const emit = defineEmits(['update:visible'])

const handleClick = () => {
  emit('update:visible', false)
}
</script>

<style scoped>
.voice-animation {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  z-index: 9999;
}

.voice-animation-content {
  background: rgba(255, 255, 255, 0.1);
  padding: 40px;
  border-radius: 50%;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}

.microphone-icon {
  position: relative;
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.microphone-icon i {
  font-size: 40px;
  color: #ffffff;
  animation: pulse 1.5s infinite;
  // text-shadow: 0 0 20px rgba(255, 255, 255, 0.8);
}

.pulse-ring {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 4px solid #ffffff;
  animation: pulse-ring 1.5s infinite;
  box-shadow: 0 0 20px rgba(255, 255, 255, 0.4);
}

.voice-waves {
  position: absolute;
  bottom: -25px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
}

.wave {
  width: 4px;
  height: 25px;
  background-color: #ffffff;
  animation: wave 1s infinite;
  box-shadow: 0 0 10px rgba(255, 255, 255, 0.8);
}

.wave:nth-child(2) {
  animation-delay: 0.2s;
}

.wave:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes pulse {
  0% {
    transform: scale(1);
    opacity: 0.8;
  }
  50% {
    transform: scale(1.2);
    opacity: 1;
  }
  100% {
    transform: scale(1);
    opacity: 0.8;
  }
}

@keyframes pulse-ring {
  0% {
    transform: scale(0.8);
    opacity: 0.8;
  }
  100% {
    transform: scale(1.5);
    opacity: 0;
  }
}

@keyframes wave {
  0% {
    height: 8px;
    opacity: 0.6;
  }
  50% {
    height: 25px;
    opacity: 1;
  }
  100% {
    height: 8px;
    opacity: 0.6;
  }
}
</style> 