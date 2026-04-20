import { maHttp } from '@/utils/axios'
import axios from 'axios'

export function loginApi(params: { username: string; password: string }) {
  return maHttp.post('/auth/login', {
    username: params.username,
    password: params.password,
    tenantId: '000000',
    grantType: 'password',
    clientId: 'e5cd7e4891bf95d1d19206ce24a7b32e',
  })
}

export function getUserInfo() {
  return maHttp.get('/user/getUserInfo')
}

export async function checkToken() {
  try {
    const res: any = await axios.post('/auth/token/check', {
      access_token: localStorage.getItem('token'),
    })
    return res.data
  } catch (error) {}
}
