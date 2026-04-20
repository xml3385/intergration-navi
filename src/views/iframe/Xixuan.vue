<script lang="ts" setup>
import { h, ref } from 'vue'
import { useRouter } from 'vue-router'
import Tabbar from '@/views/enterprise/Tabbar/index.vue'
import Home from '~icons/home/home'
import Density from './chart/Density.vue'
import Transport from './chart/Transport.vue'
import Production from './chart/Production.vue'
import Huifen from './chart/Huifen.vue'
import Cangwei from './chart/Cangwei.vue'
import Amount from './chart/Amount.vue'
import Efficient from './chart/Efficient.vue'
import DeviceStatus from './chart/DeviceStatus.vue'
import Liuliang from './chart/Liuliang.vue'
import SystemRun from './chart/SystemRun.vue'
import ASystem from './model/ASystem.vue'
import BSystem from './model/BSystem.vue'
import MonitorList from './model/MonitorList.vue'

const router = useRouter()
const aSystem = ref()
const bSystem = ref()
const monitorList = ref()

function back() {
  router.push('/home')
}

const mainMenuItems = [
  {
    component: h('span', {}, '生产调度'),
    onClick: () => {
      router.push('/gis')
    },
  },
  {
    component: h('span', {}, '生产控制'),
    onClick: () => {
      router.push('/xixuan')
    },
  },
]
</script>

<template>
  <div class="iframe-wrapper">
    <div class="left">
      <Density />
      <Liuliang />
      <Cangwei />
    </div>

    <div class="middle">
      <Amount />
      <DeviceStatus :showModalA="aSystem?.showModal"  :showModalB="bSystem?.showModal"
      :showModalMonitor="monitorList?.showModal"
      />
      <Efficient />
      <SystemRun />
    </div>

    <div class="right">
      <Production />
      <Transport />
      <Huifen />
    </div>

    <el-button @click="back" class="back-button" circle type="primary">
      <el-icon :size="16" :color="'#fff'"><Home /></el-icon>
    </el-button>
<!-- 
    <Tabbar
      :width="280"
      size="large"
      type="rect"
      class="main-bar"
      :menuItems="mainMenuItems"
      :activeIndex="1" /> -->

    <ASystem ref="aSystem" />
    <BSystem ref="bSystem" />
    <MonitorList ref="monitorList" />
  </div>
</template>

<style lang="less" scoped>
.iframe-wrapper {
  display: flex;
  position: relative;
  height: 100%;
  padding: 16px 36px;
  background: #28282a;
  overflow: hidden;

  .left,
  .right {
    width: 30vw;
  }

  .middle {
    width: 40vw;
    margin: 0 24px;
  }

  .main-bar {
    position: fixed;
    left: 50%;
    transform: translateX(-50%);
    z-index: 10;
    bottom: 14px;
  }
}

.back-button {
  position: absolute;
  top: 60px;
  left: 1px;
  z-index: 10;
}
</style>
