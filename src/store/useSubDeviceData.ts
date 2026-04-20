import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useSubDeviceData = defineStore(
  'subDeviceData',
  () => {
    const subDeviceData = ref<any>([
      {
        id: 1,
        deviceName: '监控设备',
        deviceScene: '监控场景',
        protocol: '协议类',
        url: 'url',
        deviceType: '设备类型',
        workStatus: '工作状态',
        deviceStatus: '设备状态',
        controllerId: 1,
      }
    ])

    function addDevice(device: any) {
      subDeviceData.value.unshift({ ...device, id: subDeviceData.value.length + 1 })
    }

    function editDevice(device: any) {
      const index = subDeviceData.value.findIndex((item: any) => item.id === device.id)
      subDeviceData.value.splice(index, 1, device)
    }

    function deleteDevice(id: number) {
      const index = subDeviceData.value.findIndex((item: any) => item.id === id)
      subDeviceData.value.splice(index, 1)
    }

    function getSubDeviceData(controllerId: number) {
      return subDeviceData.value.filter((item: any) => item.controllerId === controllerId)
    }

    return { subDeviceData, addDevice, editDevice, deleteDevice, getSubDeviceData }
  },
  {
    persist: true,
  },
)
