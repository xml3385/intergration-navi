import { h } from 'vue'
import TabItem from '@/components/TabItem/index.vue'
import Business from '~icons/home/business'
import Overview from '~icons/home/overview'
import Alert from '~icons/home/alert'
import { Cpu, OfficeBuilding } from '@element-plus/icons-vue'
import router from '@/router'
import MonitoringCenter from '~icons/home/MonitoringCenter'

export const marks = [
  {
    src: '/images/marks/2035.png',
    x: 2039,
    y: 1720,
    width: 102,
    height: 200,
  },
  {
    src: '/images/marks/2035.png',
    x: 3000,
    y: 1540,
    width: 102,
    height: 200,
  },
  {
    src: '/images/marks/2036.png',
    x: 1145,
    y: 1640,
    width: 118,
    height: 216,
  },
  {
    src: '/images/marks/2032.png',
    x: 2830,
    y: 1355,
    width: 250,
    height: 397,
  },
  {
    src: '/images/marks/2008.png',
    x: 3080,
    y: 420,
    width: 102,
    height: 339,
  },
  {
    src: '/images/marks/2034.png',
    x: 3870,
    y: 1380,
    width: 102,
    height: 200,
  },
  {
    src: '/images/marks/2012.png',
    x: 3630,
    y: 460,
    width: 102,
    height: 118,
  },
  {
    src: '/images/marks/1999.png',
    x: 1000,
    y: 759,
    width: 58,
    height: 89,
  },
  {
    src: '/images/marks/1999.png',
    x: 1600,
    y: 700,
    width: 58,
    height: 89,
  },
  {
    src: '/images/marks/1999.png',
    x: 2216,
    y: 1150,
    width: 58,
    height: 89,
  },
  {
    src: '/images/marks/1999.png',
    x: 3414,
    y: 1300,
    width: 58,
    height: 89,
  },
  {
    src: '/images/marks/1999.png',
    x: 2632,
    y: 1600,
    width: 58,
    height: 89,
  },
  {
    src: '/images/marks/1999.png',
    x: 1980,
    y: 1920,
    width: 58,
    height: 89,
  },
  {
    src: '/images/marks/1999.png',
    x: 1500,
    y: 2080,
    width: 58,
    height: 89,
  },
  {
    src: '/images/marks/1999.png',
    x: 2890,
    y: 1900,
    width: 58,
    height: 89,
  },
]

export const mainMenuItems = [
  {
    component: h(TabItem, { icon: h(Overview), name: '矿井总览' }),
    onClick: () => {},
  },
  {
    component: h(TabItem, { icon: h(Business), name: '业务系统' }),
    onClick: () => {},
  },
  {
    component: h(TabItem, { icon: h(MonitoringCenter), name: '监控中心' }),
    onClick: () => {
      router.push('/monitor')
    },
  },
  {
    component: h(TabItem, { icon: h(Alert), name: '报警中心' }),
    onClick: () => {
      router.push('/alarm')
    },
  },
  {
    component: h(TabItem, { icon: h(Cpu), name: '设备中心' }),
    onClick: () => {
      router.push('/control/device')
    },
  },
  {
    component: h(TabItem, { icon: h(OfficeBuilding), name: '生产调度' }),
    onClick: () => {
      router.push('/gis')
    },
  },  
]

export const secondMenuItems = [
  {
    component: h('span', {}, '综采'),
    onClick: () => {
      router.push('/enterprise/zongcai')
    },
  },
  {
    component: h('span', {}, '掘进'),
    onClick: () => {
      router.push('/enterprise/juejin')
    },
  },
  {
    component: h('span', {}, '主运输'),
    onClick: () => {
      router.push('/enterprise/yunshu')
    },
  },
  {
    component: h('span', {}, '供电'),
    onClick: () => {
      router.push('/enterprise/biandian')
    },
  },
  {
    component: h('span', {}, '排水'),
    onClick: () => {
      router.push('/enterprise/paishui')
    },
  },
  {
    component: h('span', {}, '塔里通风'),
    onClick: () => {
      router.push('/enterprise/zhikong')
    },
  },
  {
    component: h('span', {}, '运顺通风'),
    onClick: () => {
      router.push('/enterprise/tongfeng')
    },
  },
  {
    component: h('span', {}, '瓦斯抽采'),
    onClick: () => {
      router.push('/enterprise/wasi')
    },
  },
]

export const actionSemantics = [
  {
    list: ['退出登录', '帮我退出登录', '我要退出登录'],
    key: 'logout',
    output:
      '好的，即将退出登录。如果您需要再次访问该网站或应用程序，请重新输入您的用户名和密码进行登录。',
    beforeLogoutTime: 6000,
    action: () => {
      router.push('/login')
    },
  },
  {
    list: ['怎么退出登录', '我想知道怎么退出登录', '如何退出登录'],
    key: 'wantLogout',
    output: '您可以点击右上角的用户按钮进行退出登录操作。',
    beforeLogoutTime: 3000,
    action: () => {},
  },
  {
    list: ['告警在哪里', '告警在什么位置', '如何切换告警', '如何查看告警', '告警在哪里处理'],
    key: 'wantAlert',
    output: '您可以点击右上角的切换按钮查看告警信息。',
    beforeLogoutTime: 3000,
    action: () => {},
  },
  {
    list: [
      '报警中心',
      '帮我查看报警',
      '我要看告警',
      '切换告警',
      '切换告警页面',
      '查看告警',
      '切换到告警页面',
      '进入报警中心',
    ],
    key: 'alertCenter',
    output: '好的，现在帮您进入视频异常报警系统。',
    beforeLogoutTime: 2000,
    action: () => {
      // exchange.value = !exchange.value
      router.push('/alarm')
    },
  },
  {
    list: [
      '监控中心',
      '我要看监控中心',
      '切换监控中心',
      '切换监控中心页面',
      '查看监控中心',
      '切换到监控中心',
      '进入监控中心',
      '实时监控',
    ],
    key: 'monitoringCenter',
    output: '好的，现在帮您切换到监控中心界面。',
    beforeLogoutTime: 2000,
    action: () => {
      router.push('/monitor')
    },
  },
  {
    list: [
      '设备中心',
      '我要看设备中心',
      '切换设备中心',
      '切换设备中心页面',
      '查看设备中心',
      '切换到设备中心',
      '进入设备中心',
    ],
    key: 'controlDevice',
    output: '好的，现在帮您切换到设备中心界面。',
    beforeLogoutTime: 2000,
    action: () => {
      router.push('/control/device')
    },
  },
  {
    list: [
      '编辑器',
      '矿山中控编辑器',
      '我要看矿山中控编辑器',
      '切换编辑器',
      '切换编辑器页面',
      '查看编辑器',
      '切换到编辑器',
      '进入编辑器',
      '我要看编辑器',
      '切换矿山中控编辑器',
      '切换矿山中控编辑器页面',
      '查看矿山中控编辑器',
      '切换矿山中控到编辑器',
      '进入矿山中控编辑器',
    ],
    key: 'controlEditor',
    output: '好的，现在帮您切换到矿山中控编辑器界面。',
    beforeLogoutTime: 2000,
    action: () => {
      router.push('/control/editor')
    },
  },
]

export function getHistory(
  chatStacks: {
    type: 'left' | 'right'
    htmlContent: string
  }[],
) {
  return chatStacks.map((item) => {
    return {
      role: item.type === 'left' ? 'user' : 'assistant',
      content: item.htmlContent,
    }
  })
}
