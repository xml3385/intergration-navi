<script lang="ts" setup>
import { ref, inject } from 'vue'
import { useRouter } from 'vue-router'
import { useShowLeftPart } from '@/store/useChartStatus'
import { Close } from '@element-plus/icons-vue'

const router = useRouter()
const showAllChartStore = useShowLeftPart()
const is16_9 = inject('is16_9')

const aiMenus = ref([
  { icon: '智能矿山助手', title: '矿山智能助手' },
  { icon: '安规智能助手', title: '安规智能助手' },
])

const productionMenus = ref([
  { icon: '综采', title: '综采工作面', path: '/enterprise/zongcai' },
  { icon: '综掘', title: '综掘工作面', path: '/enterprise/juejin' },
  { icon: '通风', title: '通风系统', path: '/enterprise/tongfeng/0' },
  { icon: '供电', title: '供电系统', path: '/enterprise/biandian/0' },
  { icon: '排水', title: '排水系统', path: '/enterprise/paishui/0' },
  { icon: '主煤流', title: '主运输', path: '/enterprise/yunshu/0' },
  { icon: '智能压风系统', title: '压风系统', path: '/yafeng' },
  { icon: '架空乘人', title: '架空乘人', path: '/houche' },
  { icon: '瓦斯抽放', title: '瓦斯抽采', path: '/enterprise/wasi' },
  { icon: '洗选', title: '洗选系统', path: '/xixuan' },
  { icon: '铁路智能装车', title: '装车系统', path: '/zhuangche' },
  // { icon: '汽车智能装运', title: '汽车智能装运', path: '/zhuangche' },
  { icon: '智能水处理', title: '智能水处理' },
  // { icon: '智能故障诊断', title: '故障智能诊断' },
])

const safetyMenus = ref([
  { icon: 'GIS', title: 'GIS一张图', path: '/gis' },
  { icon: '视频监控', title: '视频监控', path: '/monitor' },
  { icon: '安全管控', title: '告警信息' },
  { icon: '人员定位系统', title: '人员定位', path: '/people-position' },
  // { icon: '顶板灾害', title: '灾害研判', path: '/dingban-zaihai' },
  { icon: '瓦斯预警', title: '灾害研判', path: '/wasi-yujing' },
  { icon: '生产调度', title: '日常填报', path: '/dailyfilling' },
  { icon: '安全等级', title: '气象服务', path: '/weather' },
])

const handleMenuClick = (menu: any) => {
  if (menu.title === '气象服务') {
    window.location.href = 'http://203.83.235.57:9527/'
  } else if (menu.title === '矿山智能助手') {
    showAllChartStore.showDataAssistant = true
    showAllChartStore.showNavigator = false
  } else if (menu.title === '视频监控') {
    location.href = '/admin/video/bigview'
  } else if (menu.title === '告警信息') {
    location.href = '/admin/iotnotify/alarm-messages'
  } else if (menu.title === '安规智能助手') {
    showAllChartStore.showMineAssistant = true
    showAllChartStore.showNavigator = false
  } else if (menu.path) {
    router.push(menu.path)
  }
}
</script>

<template>
  <div
    class="navigator"
    :class="{ 'navigator-16-9': is16_9 }"
    v-if="showAllChartStore.showAllChart && showAllChartStore.showNavigator">
    <div class="close-button" @click="showAllChartStore.toggleShowNavigator">
      <Close />
    </div>

    <!-- AI智能助手 -->
    <div class="menu-section">
      <div class="menu-section-title">AI智能助手</div>
      <div class="menu-grid grid-2">
        <div
          v-for="menu in aiMenus"
          :key="menu.title"
          class="menu-item"
          @click="handleMenuClick(menu)">
          <div>
            <img
              class="menu-item-image"
              :src="`/bigview/images/middle-menu/${menu.icon}.png`"
              :alt="menu.title" />
          </div>

          <div class="menu-item-title">{{ menu.title }}</div>
        </div>
      </div>
    </div>

    <!-- 生产控制类应用 -->
    <div class="menu-section">
      <div class="menu-section-title">生产控制类应用</div>
      <div class="menu-grid grid-7">
        <div
          v-for="menu in productionMenus"
          :key="menu.title"
          class="menu-item"
          @click="handleMenuClick(menu)">
          <div>
            <img
              class="menu-item-image"
              :src="`/bigview/images/middle-menu/${menu.icon}.png`"
              :alt="menu.title" />
          </div>

          <div class="menu-item-title">{{ menu.title }}</div>
        </div>
      </div>
    </div>

    <!-- 安全监测应用 -->
    <div class="menu-section">
      <div class="menu-section-title">安全监测类应用</div>
      <div class="menu-grid grid-5">
        <div
          v-for="menu in safetyMenus"
          :key="menu.title"
          class="menu-item"
          @click="handleMenuClick(menu)">
          <div class="menu-item-image">
            <img
              :src="`/bigview/images/middle-menu/${menu.icon}.png`"
              :alt="menu.title"
              height="40" />
          </div>

          <div class="menu-item-title">{{ menu.title }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="less" scoped>
.navigator {
  position: relative;
  box-sizing: border-box;
  width: 1847px;
  height: 457px;
  padding: 32px;
  display: flex;
  border-radius: 32px;
  background: linear-gradient(180deg, rgba(128, 185, 255, 0.1) 0%, rgba(0, 0, 0, 0.1) 100%);
  backdrop-filter: blur(30px);
  box-shadow:
    0px 4px 10px 0px rgba(0, 0, 0, 0.3),
    inset 0px 1px 1px 0px rgba(0, 8, 10, 0.3),
    inset 0px 1px 1px 0px rgba(255, 255, 255, 0.25);

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: url('@/assets/images/middle-shadow.png') no-repeat center center;
    z-index: -1;
  }

  .close-button {
    position: absolute;
    top: 20px;
    right: 20px;
    width: 32px;
    height: 32px;
    cursor: pointer;
  }
}

.menu-section {
  margin-bottom: 20px;
}

.menu-section-title {
  box-sizing: border-box;
  font-family: 'Arial', sans-serif;
  font-size: 20px;
  font-weight: bold;
  line-height: normal;
  letter-spacing: normal;
  color: #ffffff;
  margin-bottom: 16px;
}

.menu-grid {
  box-sizing: border-box;
  display: grid;
  gap: 15px;
  height: 360px;
  border-radius: 31.7px;
  background: rgba(0, 8, 10, 0.25);
  padding: 32px;
}

.grid-2 {
  width: 200px;
  grid-template-columns: repeat(1, 1fr);
  margin-right: 16px;
}

.grid-7 {
  width: 810px;
  grid-template-columns: repeat(6, 1fr);
  margin-right: 16px;
}

.grid-5 {
  width: 737px;
  grid-template-columns: repeat(4, 1fr);
}

.menu-item {
  margin-bottom: 36px;
}

.menu-item-image {
  box-sizing: border-box;
  width: 100px;
  height: 100px;
  margin-bottom: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s;
  padding: 16px;
  border-radius: 16px;
  background: linear-gradient(145deg, rgba(0, 8, 10, 0.3), rgba(0, 8, 10, 0.1));
  box-shadow:
    4px 4px 8px rgba(0, 0, 0, 0.2),
    -4px -4px 8px rgba(255, 255, 255, 0.05),
    inset 1px 1px 1px rgba(255, 255, 255, 0.05);
}

.menu-item-image:hover {
  transform: scale(1.2);
  box-shadow:
    6px 6px 12px rgba(0, 0, 0, 0.25),
    -6px -6px 12px rgba(255, 255, 255, 0.07),
    inset 1px 1px 1px rgba(255, 255, 255, 0.07);
}

.menu-item-title {
  width: 100px;
  color: #fff;
  font-size: 14px;
  text-align: center;
  white-space: nowrap;
}

/* 16:9 比例下的样式调整 */
.navigator-16-9 {
  width: 1300px !important;
  height: 322px !important;
  padding: 23px !important;

  .menu-section-title {
    font-size: 14px !important;
    margin-bottom: 11px !important;
  }

  .menu-grid {
    height: 253px !important;
    gap: 11px !important;
    padding: 23px !important;
    border-radius: 22px !important;
  }

  .grid-2 {
    width: 140px !important;
    margin-right: 11px !important;
  }

  .grid-7 {
    width: 570px !important;
    margin-right: 11px !important;
  }

  .grid-5 {
    width: 470px !important;
  }

  .menu-item {
    margin-bottom: 25px !important;
  }

  .menu-item-image {
    width: 70px !important;
    height: 70px !important;
    margin-bottom: 11px !important;
    padding: 11px !important;
    border-radius: 11px !important;
  }

  .menu-item-title {
    width: 70px !important;
    font-size: 14px !important;
    white-space: nowrap !important;
  }

  .close-button {
    top: 14px !important;
    right: 14px !important;
    width: 23px !important;
    height: 23px !important;
  }
}
</style>
