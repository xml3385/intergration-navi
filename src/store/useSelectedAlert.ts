import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useSelectedAlert = defineStore('selectedAlert', () => {
  const selectedAlert = ref<any>()
  const dialogVisible = ref<boolean>(false)
  const alertList = ref<any[]>([])

  function setSelectedAlert(value: any) {
    selectedAlert.value = value
  }

  function setDialogVisible(value: boolean) {
    dialogVisible.value = value
  }

  function setAlertList(value: any[]) {
    alertList.value = value
  }

  return {
    selectedAlert,
    setSelectedAlert,
    dialogVisible,
    setDialogVisible,
    alertList,
    setAlertList,
  }
})
