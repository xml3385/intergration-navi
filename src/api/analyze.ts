import { maHttp } from '@/utils/axios'

export function updateModelAlert(params: {
  comments: string
  id: number
  operator: string
  user: { id: number }
}) {
  return maHttp.post('/mm/modelAlert/updateModelAlert', {
    status: 3,
    ...params,
  })
}

export function getMonitorTree() {
  return maHttp.get('http://10.200.206.111:31132/video/stream/getCameraTree')
}

export function getMonitorNameWithAlert() {
  return maHttp.get('/mm/modelAlert/getMonitorNameWithAlert')
}

export function getModelNameWithAlert() {
  return maHttp.get('/mm/modelAlert/getModelNameWithAlert')
}

export function dynamicFindModelAlert1(
  monitorName,
  modelName,
  status,
  alertLevel,
  startTime,
  endTime,
) {
  return maHttp.get(
    '/mm/modelAlert/dynamicFindModelAlert?monitorName=' +
      encodeURIComponent(monitorName) +
      '&modelName=' +
      encodeURIComponent(modelName) +
      '&status=' +
      status +
      '&alertLevel=' +
      alertLevel +
      '&startTime=' +
      startTime +
      '&endTime' +
      endTime,
  )
}

export function dynamicFindModelAlert() {
  return maHttp.get('/mm/modelAlert/dynamicFindModelAlert')
}

export function getModelNameByMonitorString(monitorName) {
  return maHttp.get(
    '/mm/modelAlert/getModelNameByMonitorString?monitorName=' + encodeURIComponent(monitorName),
  )
}

export function deleteModelAlert(jsondata) {
  return maHttp.post('/mm/modelAlert/deleteModelAlert', jsondata)
}
export function getSnapUrl(monitorId: number) {
  return maHttp.get(`/ma/zlm/getSnapUrl?monitorId=${monitorId}`)
}

export function findAllModelHasMineServiceAndHasController() {
  return maHttp.get('cm/controller/findAllModelHasMineServiceAndHasController?monitorType=1')
}

export function findDatasetByDataType() {
  return maHttp.get('ma/monitorDataset/findDatasetByDataType?monitorId=9127')
}
