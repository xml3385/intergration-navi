import { loginApi } from '@/api/login'
import { AesEncryption } from '../cipher'

export async function login() {
  const ase: AesEncryption = new AesEncryption({
    key: 'SHsq3r2gCWf32s5j',
    iv: '344gSAEgf5678jNH',
  })
  const username = ase.encryptByAES('cyc')
  const password = ase.encryptByAES('123456')

  const { token } = await loginApi({
    username,
    password,
  })
  localStorage.setItem('token', token[0])
}
