import type { Ref } from 'vue'
import { useRouter } from 'vue-router'
import { useEventListener } from '@vueuse/core'

interface MonitorLike {
  showDialog: (message?: any) => void
  closeDialog: () => void
}

export function useRouterChangeListener(params: { monitorRef: Ref<MonitorLike | undefined> }) {
  const router = useRouter()
  const { monitorRef } = params

  const stop = useEventListener(window, 'message', (event: MessageEvent<any>) => {
    if (event?.data?.source === 'HongHuang') {
      if (event.data.type === 'openMonitor') {
        monitorRef.value?.showDialog()
      } else if (event.data.type === 'closeMonitor') {
        monitorRef.value?.closeDialog()
      }
      return
    }

    if (event?.data?.type === 'SurvCam') {
      const json = event.data.payload
      monitorRef.value?.showDialog(json?.message)
    } else if (event?.data?.type === 'tunnelPageRouter') {
      console.log('tunnelPageRouter', event.data)

      const message = event.data.payload.message
      const routeMap: Record<string, string> = {
        QiCheZhuangCheZhan00: '/zhuangche',
        QiCheZhuangCheZhan01: '/zhuangche',
        XiMeiChang: '/xixuan',
        ShangShiTouTongFeng: '/enterprise/tongfeng/0',
        ZhongYangShuiBengFang: '/enterprise/paishui/1',
        ZhongYangBianDianSuo: '/enterprise/biandian/0',
        WaSiChouFangZhan: '/enterprise/wasi',
        JueJin3218HuiFengShunCao: '/enterprise/biandian/4',
        JueJin3218YunShuShunCao: '/enterprise/biandian/4',
        '3306ZongCai': '/enterprise/zongcai',
        ErCaiQuBianDianSuo: '/enterprise/biandian/1',
        '3217ZongCai': '/enterprise/zongcai',
        JueJin3305HuiFengShunCao: '/enterprise/biandian/5',
        JueJin3305WaSiZhiLiHang: '/enterprise/biandian/5',
        TaLiTongFeng: '/enterprise/tongfeng/1',
        SanCaiQuBianDianSuo: '/enterprise/biandian/2',
        SanCaiQuShuiBengFang: '/enterprise/paishui/2',
        'JueJin3218BianJieHuiFeng2Duan':'/enterprise/biandian/4',
        'JueJin3216YunShuShunCao':'/enterprise/biandian/10',
        'JueJin3301HuiFengShunCao':'/enterprise/biandian/4',
        'JueJin3305YunShuShunCao2Duan':'/enterprise/biandian/5'
      }

      const tunnelPageRoute = routeMap[message]
      if (tunnelPageRoute) {
        router.push(tunnelPageRoute)
      }
    }
  })

  return { stop }
}
