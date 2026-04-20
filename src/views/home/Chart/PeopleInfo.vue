<script lang="ts" setup>
import ChartWrapper from './ChartWrapper.vue'
import { panelHttp } from '@/utils/axios/index.ts'
import { ref, onMounted, onUnmounted, inject } from 'vue'

defineProps<{
  left?: boolean
}>()

interface LeaderData {
  零点班: string
  八点班: string
  四点班: string
  值班领导: string
  行政口领导: string
  生产口领导: string
}
interface PersonData {
  currentShiftCount: number
  totalUnderground: number
}

const leaderData = ref<LeaderData>({
  值班领导: '****',
  行政口领导: '****',
  生产口领导: '****',
  零点班: '****',
  八点班: '****',
  四点班: '****',
})
const personData = ref<PersonData>({
  currentShiftCount: 0,
  totalUnderground: 0,
})
const is16_9 = inject('is16_9', false)
const isSmall = inject('isSmall', false)
let timer: NodeJS.Timeout | null = null

const fetchData = async () => {
  try {
    // Mock数据 - 领导信息
    const mockLeaderData = {
      值班领导: '李小忠',
      行政口领导: '庞怀亮',
      生产口领导: '韩向其',
      零点班: '岳延朋',
      八点班: '尹斌',
      四点班: '王磊'
    }
    leaderData.value = mockLeaderData

    // Mock数据 - 人员统计
    personData.value.currentShiftCount = 366
    personData.value.totalUnderground = 435
  } catch (error) {
    console.error('获取数据失败:', error)
  }
}

onMounted(() => {
  fetchData()
  timer = setInterval(fetchData, 60 * 1000)
})

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
})
</script>

<template>
  <ChartWrapper title="人员信息" chartName="base-msg" :left="left">
    <div class="base-msg" :class="{ 'base-msg_16_9': is16_9, 'base-msg_small': isSmall }">
      <div class="count-info">
        <div class="count-item">
          <span class="label">当前井下人数</span>
          <span class="number">{{ personData.totalUnderground }}</span>
        </div>
        <div class="count-item">
          <span class="label">当前班人数</span>
          <span class="number green">{{ personData.currentShiftCount }}</span>
        </div>
      </div>
      <div class="section-title">带班领导</div>
      <div class="leader-section">
        <div class="leader-grid">
          <div class="leader-item">
            <span class="role">值班领导</span>
            <span class="name">{{ leaderData['值班领导'] }}</span>
          </div>
          <div class="leader-item">
            <span class="role">行政领导</span>
            <span class="name">{{ leaderData['行政口领导'] }}</span>
          </div>
          <div class="leader-item">
            <span class="role">生产领导</span>
            <span class="name">{{ leaderData['生产口领导'] }}</span>
          </div>
          <div class="leader-item">
            <span class="role">零点班</span>
            <span class="name">{{ leaderData['零点班'] }}</span>
          </div>
          <div class="leader-item">
            <span class="role">八点班</span>
            <span class="name">{{ leaderData['八点班'] }}</span>
          </div>
          <div class="leader-item">
            <span class="role">四点班</span>
            <span class="name">{{ leaderData['四点班'] }}</span>
          </div>
        </div>
      </div>
    </div>
  </ChartWrapper>
</template>

<style lang="less" scoped>
.base-msg {
  width: 100%;
  height: 100%;
  color: #fff;
  padding: 16px 0;

  .count-info {
    background: rgba(0, 8, 10, 0.25);
    width: 100%;
    min-height: 95px;
    border-radius: 16px;
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    padding: 16px 0;

    .count-item {
      display: flex;
      align-items: baseline;
      .label {
        font-size: 14px;
        color: rgba(255, 255, 255, 0.7);
        white-space: nowrap;
      }

      .number {
        margin-left: 8px;
        font-size: 40px;
        font-weight: bold;
        color: #48bcff;
        // text-shadow: 0 0 10px currentColor;

        &.green {
          color: #67fd66;
          // text-shadow: 0 0 10px currentColor;
        }
      }
    }
  }

  .section-title {
    margin: 3% 0;
    font-size: 20px;
    font-weight: bold;
    line-height: normal;
    letter-spacing: normal;
    color: #ffffff;
  }

  .leader-section {
    background: rgba(0, 8, 10, 0.25);
    border-radius: 16px;
    padding: 16px 0px;

    .leader-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
      padding: 16px 0;

      .leader-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 13px;

        .role {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.7);
          font-weight: 500;
        }

        .name {
          font-family: HarmonyOS Sans SC;
          font-size: 24px;
          color: #48bcff;
          font-weight: bold;
        }
      }
    }
  }
}

.base-msg_16_9 {
  .count-info {
    min-height: 4%;
    border-radius: 16px;
    .count-item {
      .label {
        font-size: 0.6vw;
      }
      .number {
        margin-left: 0.4%;
        font-size: 1.8vw;
      }
    }
  }

  .section-title {
    font-size: 1vw;
  }

  .leader-section {
    padding: 1% 1.3%;
    border-radius: 16px;

    .leader-grid {
      gap: 0.8%;
      .leader-item {
        gap: 0.5%;
        .role {
          font-size: 0.6vw;
        }

        .name {
          font-size: 1vw;
        }
      }
    }
  }
}

// .base-msg_small {
//   gap: 12px;

//   .count-info {
//     padding: 4px 4px;
//     border-radius: 12px;

//     .count-item {
//       .label {
//         font-size: 11px;
//       }

//       .number {
//         font-size: 28px;
//       }
//     }
//   }

//   .section-title {
//     font-size: 16px;
//   }

//   .leader-section {
//     padding: 2px 2px;
//     border-radius: 12px;

//     .leader-grid {
//       gap: 12px;

//       .leader-row {
//         .leader-item {
//           gap: 6px;

//           .role {
//             font-size: 11px;
//           }

//           .name {
//             font-size: 18px;
//           }
//         }
//       }
//     }
//   }
// }
</style>
