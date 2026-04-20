import axios from 'axios'

export const maHttp = axios.create({
  timeout: 20000,
  headers: { 'Content-Type': 'application/json;charset=utf-8' },
})

maHttp.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers['Authorization'] = token
  }
  return config
})

maHttp.interceptors.response.use((res) => {
  const { code, payload, data } = res.data

  if (code === 'MS_20000' || code == 200) {
    return payload || data
  } else {
    throw new Error(res.data)
  }
})

interface MsResult extends Array<any> {
  content?: any
  token?: any
  userId?: any
  username?: any
}

declare module 'axios' {
  interface AxiosResponse extends MsResult {}
}
