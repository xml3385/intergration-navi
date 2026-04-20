import { createRouter, createWebHistory } from 'vue-router'
import NProgress from 'nprogress'
import { checkToken } from '@/api/login'

const routes = [
  {
    path: '/home',
    name: 'home',
    component: () => import('@/views/home/index.vue'),
    meta: {
      title: '首页',
    },
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/login/index.vue'),
    meta: {
      title: '登录页面',
    },
  },
  {
    path: '/gas-drainage',
    name: 'gasDrainage',
    component: () => import('@/views/gasDrainage/index.vue'),
    meta: {
      title: '瓦斯抽采页面',
    },
  },
  {
    path: '/monitor',
    name: 'monitor',
    component: () => import('@/views/monitor/index.vue'),
    meta: {
      title: '监控中心',
    },
  },
  {
    path: '/alarm',
    name: 'alarm',
    component: () => import('@/views/alarm/index.vue'),
    meta: {
      title: '报警中心',
    },
  },
  {
    path: '/editor',
    name: 'editor',
    component: () => import('@/views/control/editor/index.vue'),
    meta: {
      title: '编辑器',
    },
  },
  {
    path: '/control',
    name: 'control',
    component: () => import('@/views/control/index.vue'),
    children: [
      {
        path: 'device',
        name: 'device',
        component: () => import('@/views/control/device/index.vue'),
        meta: {
          title: '控制中心',
        },
      },
    ],
  },
  {
    path: '/workface',
    name: 'workface',
    component: () => import('@/views/home/workface/Workface.vue'),
    meta: {
      title: '综采工作面',
    },
  },
  {
    path: '/juejin',
    name: 'juejin',
    component: () => import('@/views/home/juejin/Juejin.vue'),
  },
  {
    path: '/shearer',
    name: 'shearer',
    component: () => import('@/views/Shearer/index.vue'),
    meta: {
      title: '采煤机',
    },
  },
  {
    path: '/anchor-digging',
    name: 'anchorDigging',
    component: () => import('@/views/AnchorDigging/index.vue'),
    meta: {
      title: '掘锚一体机',
    },
  },
  {
    path: '/explode/:id',
    name: 'explode',
    component: () => import('@/views/explode/item/index.vue'),
  },
  {
    path: '/enterprise',
    name: 'enterprise',
    children: [
      {
        path: 'tongfeng/:index',
        name: 'tongfeng',
        component: () => import('@/views/enterprise/Tongfeng.vue'),
      },
      {
        path: 'zhikong',
        name: 'zhikong',
        component: () => import('@/views/enterprise/Zhikong.vue'),
      },
      {
        path: 'paishui/:index',
        name: 'paishui',
        component: () => import('@/views/enterprise/Paishui.vue'),
      },
      {
        path: 'yunshu/:index',
        name: 'yunshu',
        component: () => import('@/views/enterprise/Yunshu.vue'),
      },
      {
        path: 'zongcai',
        name: 'zongcai',
        component: () => import('@/views/enterprise/Zongcai.vue'),
      },
      {
        path: 'juejin',
        name: 'child-juejin',
        component: () => import('@/views/enterprise/Juejin.vue'),
      },
      {
        path: 'biandian/:index',
        name: 'biandian',
        component: () => import('@/views/enterprise/Biandian.vue'),
      },
      {
        path: 'wasi',
        name: 'wasi',
        component: () => import('@/views/enterprise/Wasi.vue'),
      },
    ],
  },
  {
    path: '/gis',
    name: 'gis',
    component: () => import('@/views/iframe/Gis.vue'),
  },
  {
    path: '/xixuan',
    name: 'xixuan',
    component: () => import('@/views/iframe/Xixuan.vue'),
  },
  {
    path: '/dailyfilling',
    name: 'dailyFilling',
    component: () => import('@/views/iframe/DailyFilling.vue'),
  },
  {
    path: '/people-position',
    name: 'peoplePosition',
    component: () => import('@/views/iframe/PeoplePosition.vue'),
  },
  {
    path: '/yafeng',
    name: 'yafeng',
    component: () => import('@/views/enterprise/Yafeng.vue'),
  },
  {
    path: '/zhuangche',
    name: 'zhuangche',
    component: () => import('@/views/enterprise/Zhuangche.vue'),
  },
  {
    path: '/houche',
    name: 'houche',
    component: () => import('@/views/enterprise/Houche.vue'),
  },
  {
    path: '/wasi-yujing',
    name: 'wasiYujing',
    component: () => import('@/views/iframe/WasiYujing.vue'),
  },
  {
    path: '/dingban-zaihai',
    name: 'dingbanZaihai',
    component: () => import('@/views/iframe/DingbanZaihai.vue'),
  },
  {
    path: '/',
    redirect: '/home',
  },
]

const router = createRouter({
  history: createWebHistory('/bigview/'),
  routes,
})

router.beforeEach(async (to, from, next) => {
  console.log('from', from)
  NProgress.start()
  
  // 如果from或to的path包含enterprise，跳过校验
  if (from.path.includes('enterprise') || to.path.includes('enterprise')) {
    next()
    return
  }
  
  // 检查token是否存在
  const token = localStorage.getItem('token')
  
  // 如果要访问登录页，直接放行
  if (to.path === '/login') {
    next()
    return
  }
  
  // 如果没有token且不是访问登录页，跳转到登录页
  if (!token) {
    next('/login')
    return
  } else {
    const res = await checkToken()
    if (res && res.code === 200) {
      next()
    } else {
      next('/login')
    }
  }
})

router.afterEach(() => {
  NProgress.done()
})

export default router
