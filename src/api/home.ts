interface PageParams {
  current?: number
  size?: number
  order?: string
  column?: string
}

// 保存当前的 AbortController
let currentController: AbortController | null = null

export async function getHomeAlert(
  params: PageParams = { current: 1, size: 1000, order: 'desc', column: 'createTime' },
) {
  // 如果存在未完成的请求，取消它
  if (currentController) {
    currentController.abort()
  }

  // 创建新的 AbortController
  currentController = new AbortController()

  const queryString = new URLSearchParams({
    pageNo: params.current?.toString() || '1',
    pageSize: params.size?.toString() || '1000',
    order: params.order || 'asc',
    column: params.column || 'createTime',
  }).toString()

  try {
    const res = await fetch(
      `http://10.10.61.200:29999/jeecg-system/gzm/testGzm/list?${queryString}`,
      {
        headers: {
          'Content-Type': 'application/json',
        },
        signal: currentController.signal, // 添加 signal
      },
    )
    const data = await res.json()
    currentController = null // 请求完成后清空
    return data.result.records
  } catch (error) {
    // 如果是取消请求导致的错误，我们不需要抛出
    if (error instanceof Error && error.name === 'AbortError') {
      return []
    }
    throw error // 其他错误正常抛出
  }
}

interface AlertProcessParams {
  createBy?: string
  createTime?: string
  event?: string
  gzmId?: number
  id?: string
  processStatus?: number
  sysOrgCode?: string
  updateBy?: string
  updateTime?: string
}

export async function processAlert(params: AlertProcessParams) {
  try {
    const res = await fetch('http://10.10.61.200:29999/jeecg-system/gzm/testGzm/edit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(params),
    })
    const data = await res.json()
    return data.result
  } catch (error) {
    throw error
  }
}
