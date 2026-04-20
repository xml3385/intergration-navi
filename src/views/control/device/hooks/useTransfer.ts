import { findAllModelHasMineServiceAndHasController, findDatasetByDataType } from '@/api/analyze'
import { onMounted, ref } from 'vue'

export function useTransfer() {
  const transferData = ref<any>([])
  const datasetData = ref<any>([])

  async function getTransferData() {
    transferData.value = await findAllModelHasMineServiceAndHasController()
  }

  async function getDatasetData() {
    datasetData.value = await findDatasetByDataType()
  }

  onMounted(() => {
    getTransferData()
    getDatasetData()
  })

  return {
    transferData,
    datasetData,
  }
}
