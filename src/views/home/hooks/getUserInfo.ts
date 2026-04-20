import { getUserInfo } from '@/api/login'
import { onMounted } from 'vue'

export function useUserInfo() {
  async function getUserInfoReq() {
    const { userId, username } = await getUserInfo()
    localStorage.setItem('userId', userId)
    localStorage.setItem('username', username)
  }

  onMounted(() => {
    getUserInfoReq()
  })
}
