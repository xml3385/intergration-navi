<script lang="ts" setup>
import { useRouter, useRoute } from 'vue-router'
import logo from '@/assets/images/logos/home-logo.png'
import kegong from '@/assets/images/logos/kegong.png'
import ral from '@/assets/images/icons/ral.png'
import config from '@/assets/images/icons/config.png'
import editor from '@/assets/images/icons/editor.png'
import userIcon from '@/assets/images/icons/user.png'
import { Memo } from '@element-plus/icons-vue'
import { useShowLeftPart, useChartStatus } from '@/store/useChartStatus'
import { ref, onMounted, inject, h } from 'vue'
// import { getWeatherInfo } from '@/api/weather'

const router = useRouter()
const route = useRoute()
const showAllChartStore = useShowLeftPart()
const chartStatusStore = useChartStatus()
const is16_9 = inject('is16_9', false)
const todaytdate = ref('')
const weatherInfo = ref<{
  temperature: number
  weatherText: string
  weatherIcon: string
  city: string
} | null>(null)

function updateDate() {
  const date = new Date()
  const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const weekday = weekdays[date.getDay()]

  todaytdate.value = `${year}-${month}-${day}  ${weekday}`
}

async function loadWeatherInfo() {
  try {
    // const weather = await getWeatherInfo()
    // if (weather) {
    //   weatherInfo.value = weather
    // }
  } catch (error) {
    // console.error('加载天气信息失败:', error)
  }
}

onMounted(() => {
  updateDate()
  loadWeatherInfo()

  const now = new Date()
  const tomorrow = new Date(now)
  tomorrow.setDate(tomorrow.getDate() + 1)
  tomorrow.setHours(7, 0, 0, 0)
  const timeToNextUpdate = tomorrow.getTime() - now.getTime()

  setTimeout(() => {
    updateDate()
    loadWeatherInfo()
    setInterval(
      () => {
        updateDate()
        loadWeatherInfo()
      },
      24 * 60 * 60 * 1000,
    )
  }, timeToNextUpdate)
})

function handleMenuClick(command: string) {
  switch (command) {
    case '2d-editor':
      location.href = '/2d/home'
      break
    case '2d-viewer':
      // window.open('https://minepilot.cn:9501', '_selef')
      window.location.href = 'https://minepilot.cn:9501'
      break
    case '3d-editor':
      location.href = '/3d'
      break
    case 'screen-editor':
      location.href = '/v'
      break
    case 'profile':
      location.href = '/admin/profile'
      break
    case 'plc-editor':
      window.open('http://125.34.90.125:3001/', '_blank')
      break
    case 'logout':
      router.push({ name: 'login' })
      break
  }
}

function handleAnalyticsClick() {
  location.href = '/admin/analytics'
}
</script>

<template>
  <div class="title-container">
    <div class="title" :class="{ title_16_9: is16_9 }">
      <div class="title-left">
        <img class="left-img" :src="logo" style="cursor: pointer" />
        <div class="left-date">
          <div>{{ todaytdate }}</div>
          <!-- <span v-if="weatherInfo" class="weather-info ml-24px">
          {{ weatherInfo.weatherIcon }} {{ weatherInfo.weatherText }} {{ weatherInfo.temperature }}°C
        </span> -->
        </div>
      </div>
      <div class="title-center">
        <img class="center-kegong-logo" :src="kegong" />
        <span class="center-company-title">天地王坡智能一体化管控平台</span>
      </div>

      <div class="title-right">
        <img :src="config" class="icon-btn mr-16px" @click="chartStatusStore.toggleEditMode()" />
        <img :src="ral" class="icon-btn mr-16px" @click="showAllChartStore.toggleShowAllChart()" />
        <!-- <img :src="editor" class="icon-btn mr-12px" @click="clickExchange" /> -->
        <el-icon
          class="icon-btn mr-16px"
          :size="30"
          style="font-weight: 700; color: rgba(255, 255, 255, 0.8); "
          @click="handleAnalyticsClick">
          <Memo />
        </el-icon>
        <el-dropdown @command="handleMenuClick" trigger="hover">
          <img :src="userIcon" class="icon-btn" width="32" />
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="2d-editor">2D编辑器</el-dropdown-item>
              <el-dropdown-item command="2d-viewer">2D编辑器V2.5_beta</el-dropdown-item>
              <el-dropdown-item command="3d-editor">3D编辑器</el-dropdown-item>
              <el-dropdown-item command="screen-editor">大屏编辑器</el-dropdown-item>
              <el-dropdown-item command="plc-editor">玄器PLC</el-dropdown-item>
              <el-dropdown-item command="profile">个人中心</el-dropdown-item>
              <el-dropdown-item divided command="logout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>

    <!-- 标题背景光 -->
    <div class="bglight"></div>
  </div>
</template>

<style lang="less" scoped>
.title-container {
  width: 100vw;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 10;

  .title {
    width: 100%;
    height: 38px;
    line-height: 38px;
    top: 39.52px;
    position: relative;
    opacity: 1;

    .title-left {
      position: absolute;
      left: 0;
      top: 50%;
      transform: translateY(-50%);
      display: flex;
      align-items: center;

      .left-img {
        width: 134px;
        height: 45px;
        margin-left: 32px;
        img {
          height: 100%;
          object-fit: contain;
        }
      }

      .left-date {
        margin-left: 32px;
        font-family: 'Arial', sans-serif;
        font-size: 24px;
        font-weight: 500;
        line-height: normal;
        letter-spacing: normal;
        color: rgba(255, 255, 255, 0.5);
        // display: flex;
        // align-items: center;

        // .weather-info {
        //   font-size: 20px;
        //   color: rgba(255, 255, 255, 0.7);
        //   margin-left: 24px;
        // }
      }

      .left-date_16_9 {
        margin-left: 29px;
      }
    }

    .title-center {
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      display: flex;
      align-items: center;
      .center-kegong-logo {
        width: 57.12px;
        height: 42px;
        margin-right: 30px;
      }
      .center-company-title {
        font-family: 'Arial', sans-serif;
        font-size: 32px;
        font-weight: bold;
        line-height: normal;
        text-align: center;
        letter-spacing: 0.1em;
        font-variation-settings: 'opsz' auto;
        color: #ffffff;
      }
    }

    .title-right {
      position: absolute;
      right: 0;
      top: 50%;
      transform: translateY(-50%);
      display: flex;
      align-items: center;
      margin-right: 32px;

      .icon-btn {
        cursor: pointer;
        outline: none;
        transition:
          opacity 0.3s,
          color 0.3s;

        &:hover {
          outline: none;
          opacity: 1;
          color: rgba(255, 255, 255, 1) !important;
        }

        &:focus {
          outline: none;
        }
      }
    }
  }

  .title_16_9 {
    top: 39.52px;
  }

  .bglight {
    position: absolute;
    top: 8px;
    left: 50%;
    transform: translateX(-50%);
    width: 1902.5px;
    height: 202.51px;
    background: url('@/assets/images/light.png') no-repeat center center;
    z-index: -1;
  }

  // .title_16_9 {
  //   .date {
  //     font-size: 16px;

  //     .weather-info {
  //       font-size: 14px;
  //       margin-left: 16px;
  //     }
  //   }
  // }
}
</style>
