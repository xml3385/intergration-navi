import { onMounted, computed, onUnmounted } from 'vue'
import { getHomeAlert } from '@/api/home'
import { getPercentageOfSomeDay, isToday } from '@/utils/time'
import { useSelectedAlert } from '@/store/useSelectedAlert'

export function useAlertList() {
  const selectedAlertStore = useSelectedAlert()

  const alertPosList = computed(() => {
    return selectedAlertStore.alertList
      .filter((item: any) => item.processStatus === 0)
      .filter((item: any) => isToday(item.createTime))
      .map((item: any) => ({
        id: item.id,
        percent: getPercentageOfSomeDay(item.createTime),
      }))
  })
  let timer: any

  async function getAlertList() {
    const res = await getHomeAlert()
    selectedAlertStore.setAlertList(res)
  }

  function clickBottomAlertImage(id: number | string) {
    selectedAlertStore.setDialogVisible(true)
    selectedAlertStore.setSelectedAlert(selectedAlertStore.alertList.find((item) => item.id === id))
  }

  onMounted(() => {
    getAlertList()
    // timer = setInterval(() => {
    //   getAlertList()
    // }, 1000)
  })

  onUnmounted(() => {
    clearInterval(timer)
  })

  return {
    alertPosList,
    clickBottomAlertImage,
  }
}
