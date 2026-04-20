<script lang="ts" setup>
import { Progress } from 'ant-design-vue'
import { inject } from 'vue'

interface ProductData {
  titles: {
    daily: string // 日产量标题
    monthly: string // 月产量标题
    completion: string // 完成计划标题
  }
  dailyProduction: string // 日产量
  monthlyProduction: string // 月产量
  completionRate: string // 完成计划百分比
  unit?: string // 单位（吨）
  dailyColor?: string // 日产量颜色
  monthlyColor?: string // 月产量颜色
  rateColor?: string // 完成率颜色渐变
}

withDefaults(defineProps<ProductData>(), {
  unit: '吨',
  dailyColor: '#2196F3',
  monthlyColor: '#4CAF50',
  rateColor: 'linear-gradient(180deg, #2196F3 0%, #00BCD4 100%)',
})

// 格式化数字为4位数，不足补0
const formatNumber = (num: string): string => {
  // return num.padStart(4, '0')
  return num
}
const is16_9 = inject('is16_9', false)
const isSmall = inject('isSmall', false)
</script>

<template>
  <div
    class="production-stats"
    :class="{ 'production-stats_16_9': is16_9, 'production-stats-small': isSmall }">
    <!-- 日产量 -->
    <div class="stat-item stat-item-1">
      <div class="title">{{ titles.daily }}</div>
      <div class="value" :style="{ color: dailyColor }">
        {{ formatNumber(dailyProduction) }}
      </div>
      <div class="unit">{{ unit }}</div>
    </div>

    <!-- 月产量 -->
    <div class="stat-item stat-item-2">
      <div class="title">{{ titles.monthly }}</div>
      <div class="value" :style="{ color: monthlyColor }">
        {{ formatNumber(monthlyProduction) }}
      </div>
      <div class="unit">{{ unit }}</div>
    </div>

    <!-- 完成计划 -->
    <div class="stat-item stat-item-3">
      <div class="title">{{ titles.completion }}</div>
      <Progress
        type="circle"
        :stroke-width="25"
        :stroke-color="{
          '0%': '#0080FF',
          [completionRate.slice(0, -1) + '%']: '#64F866',
        }"
        :format="(percent) => `${percent}%`"
        :style="{ color: '#fff', fontSize: is16_9 ? '14px' : '20px' }"
        :percent="Number(completionRate.slice(0, -1))" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.production-stats {
  grid-column-start: 1;
  grid-column-end: 4;
  box-sizing: border-box;
  display: flex;
  gap: 15px;
  padding: 5px 15px;
  background: rgba(0, 8, 10, 0.25);
  backdrop-filter: blur(5px);
  border-radius: 24px;
  width: 100%;
  flex: 1;
  min-height: 0;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 1;

  .title {
    font-size: 14px;
    color: #ffffff;
    margin-bottom: 2px;
    opacity: 0.8;
    text-align: center;
  }

  .value {
    font-family: 'Arial', sans-serif;
    font-size: 28px;
    font-weight: bold;
    // text-shadow: 0 0 10px currentColor;
    letter-spacing: 2px;
    line-height: 1;
    text-align: center;
  }

  .unit {
    font-size: 14px;
    color: #ffffff;
    margin-top: 2px;
    opacity: 0.8;
    text-align: center;
  }

  &:last-child {
    .completion-circle {
      margin-top: 5px;
      width: 60px;
      height: 60px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 0 15px rgba(33, 150, 243, 0.4);
      position: relative;
      overflow: hidden;

      &::after {
        content: '';
        position: absolute;
        top: 2px;
        left: 2px;
        right: 2px;
        bottom: 2px;
        border-radius: 50%;
        box-shadow: inset 0 0 10px rgba(255, 255, 255, 0.2);
      }

      .percentage {
        color: #ffffff;
        font-size: 24px;
        font-weight: bold;
        text-shadow: 0 0 8px rgba(255, 255, 255, 0.5);
        z-index: 1;
      }
    }
  }
}

.stat-item-1 {
  flex: 12;
}

.stat-item-2 {
  flex: 16;
}

.stat-item-3 {
  flex: 9;
}

:deep(.ant-progress-inner) {
  width: 56px !important;
  height: 56px !important;
}

:deep(.ant-progress-text) {
  font-family: 'Arial', sans-serif !important;
  font-size: 20px !important;
  font-weight: bold !important;
  line-height: normal !important;
  text-align: center !important;
  letter-spacing: normal !important;
  color: #ffffff !important;
}

.production-stats_16_9 {
  gap: 1%;
  padding: 0.05% 0.5%;
  border-radius: 16px;

  .stat-item {
    .title {
      font-size: 0.6vw;
      margin-bottom: 0.1%;
    }

    .value {
      font-size: 1.2vw;
    }

    .unit {
      font-size: 0.6vw;
      margin-top: 0;
    }

    &:last-child {
      .completion-circle {
        margin-top: 0.3%;
        width: 3%;
        height: 3%;
      }
    }
  }

  :deep(.ant-progress-inner) {
    width: 2.7vw !important;
    height: 2.7vw !important;
  }

  :deep(.ant-progress-text) {
    font-size: 0.9vw !important;
  }
}

// .production-stats-small {
//   height: 54px !important;
//   gap: 8px !important;
//   padding: 8px 12px !important;

//   .stat-item {
//     .title {
//       margin-bottom: 2px !important;
//     }

//     .value {
//       letter-spacing: 1px !important;
//     }
//   }

//   :deep(.ant-progress-inner) {
//     width: 36px !important;
//     height: 36px !important;
//   }

//   :deep(.ant-progress-text) {
//     font-size: 14px !important;
//   }
// }
</style>
