import { ref } from 'vue'
import { defineStore } from 'pinia'
import { mockData } from '@/views/control/device/device.data'

export const useDeviceData = defineStore(
  'deviceData',
  () => {
    const deviceData = ref<any>(mockData)

    function addDevice(device: any) {
      deviceData.value.unshift({ ...device, id: deviceData.value.length + 1 })
    }

    function editDevice(device: any) {
      const index = deviceData.value.findIndex((item: any) => item.id === device.id)
      deviceData.value.splice(index, 1, device)
    }

    function deleteDevice(id: number) {
      const index = deviceData.value.findIndex((item: any) => item.id === id)
      deviceData.value.splice(index, 1)
    }

    return { deviceData, addDevice, editDevice, deleteDevice }
  },
  {
    persist: true,
  },
)
