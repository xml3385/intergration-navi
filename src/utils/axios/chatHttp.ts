import axios from 'axios'

export const chatHttp = axios.create({
  timeout: 20000,
  headers: { 'Content-Type': 'application/json;charset=utf-8' },
})

chatHttp.interceptors.response.use((res) => {
  const { data } = res
  return data
})
