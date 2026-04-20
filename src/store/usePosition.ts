import { defineStore } from 'pinia'
import { ref } from 'vue'

export const usePosition = defineStore(
  'position',
  () => {
    const chatboxPosition = ref({
      x: 60,
      y: 10,
    })
    const panelPosition = ref({
      x: 40,
      y: 70,
    })

    const setChatboxPosition = (position: { x: number; y: number }) => {
      chatboxPosition.value = {
        x: Number(position.x),
        y: Number(position.y),
      }
    }

    const setPanelPosition = (position: { x: number; y: number }) => {
      panelPosition.value = {
        x: Number(position.x),
        y: Number(position.y),
      }
    }

    return {
      chatboxPosition,
      setChatboxPosition,
      panelPosition,
      setPanelPosition,
    }
  },
  {
    persist: true,
  },
)
