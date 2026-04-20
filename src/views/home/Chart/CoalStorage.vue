<script lang="ts" setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import ChartWrapper from './ChartWrapper.vue'
import { getBunkerWeight, getBunkerMeter } from '@/api/elseapi'

defineProps<{
  left?: boolean
}>()

const bunkerWeight = ref<
  {
    bunker_name: string
    weight: number
  }[]
>([])

const bunkerMeter = ref<
  {
    bunker_name: string
    meter: number
    total_height: number
  }[]
>([])

const fetchData = async () => {
  try {
    // Mock数据 - 重量数据
    const mockWeightData = [
      { bunker_name: '籽煤仓', weight: 1250.5 },
      { bunker_name: '末精煤仓', weight: 980.3 },
      { bunker_name: '末原煤棚', weight: 2100.8 },
      { bunker_name: '煤泥棚', weight: 750.2 },
      { bunker_name: '小块仓', weight: 1650.7 },
      { bunker_name: '中块仓', weight: 1380.9 }
    ]

    // Mock数据 - 液位数据
    const mockMeterData = [
      { bunker_name: '籽煤仓', meter: 8.5, total_height: 12.0 },
      { bunker_name: '末精煤仓', meter: 6.2, total_height: 10.0 },
      { bunker_name: '末原煤棚', meter: 9.8, total_height: 15.0 },
      { bunker_name: '煤泥棚', meter: 4.5, total_height: 8.0 },
      { bunker_name: '小块仓', meter: 7.3, total_height: 11.0 },
      { bunker_name: '中块仓', meter: 5.9, total_height: 9.5 }
    ]

    // 定义排序顺序
    const bunkerOrder = ['籽煤仓', '末精煤仓', '末原煤棚', '煤泥棚', '小块仓', '中块仓']

    // 根据自定义顺序对数据进行排序
    const sortedMeterData = mockMeterData.sort((a, b) => {
      const indexA = bunkerOrder.indexOf(a.bunker_name)
      const indexB = bunkerOrder.indexOf(b.bunker_name)

      // 如果都在顺序数组中，按照数组顺序排序
      if (indexA !== -1 && indexB !== -1) {
        return indexA - indexB
      }
      // 如果只有一个在顺序数组中，在数组中的排在前面
      if (indexA !== -1) return -1
      if (indexB !== -1) return 1
      // 如果都不在数组中，按字母顺序排序
      return a.bunker_name.localeCompare(b.bunker_name)
    })
    
    const sortedWeightData = mockWeightData.sort((a, b) => {
      const indexA = bunkerOrder.indexOf(a.bunker_name)
      const indexB = bunkerOrder.indexOf(b.bunker_name)

      // 如果都在顺序数组中，按照数组顺序排序
      if (indexA !== -1 && indexB !== -1) {
        return indexA - indexB
      }
      // 如果只有一个在顺序数组中，在数组中的排在前面
      if (indexA !== -1) return -1
      if (indexB !== -1) return 1
      // 如果都不在数组中，按字母顺序排序
      return a.bunker_name.localeCompare(b.bunker_name)
    })

    bunkerMeter.value = sortedMeterData
    bunkerWeight.value = sortedWeightData
  } catch (error) {
    console.error('获取数据失败:', error)
  }
}

onMounted(() => {
  fetchData()
  const interval = setInterval(fetchData, 60000)

  onBeforeUnmount(() => {
    clearInterval(interval)
  })
})
</script>

<template>
  <ChartWrapper title="储煤监测" chartName="people-area" :left="left">
    <div class="coal-storage">
      <div class="coal-storage-container">
        <div v-for="item in bunkerWeight" :key="item.bunker_name" class="coal-item">
          <div class="bunker-title">{{ item.bunker_name }}</div>
          <div class="weight-container">
            <span class="weight-value">{{ item.weight.toFixed(2) }}</span>
            <span class="weight-unit">t</span>
          </div>
        </div>
      </div>
      <div class="coal-storage-container">
        <div v-for="item in bunkerMeter" :key="item.bunker_name" class="coal-item-meter">
          <div class="bunker-container">
            <div class="bunker-background">
              <div
                class="bunker-level"
                :style="{
                  height: item.total_height ? `${(item.meter / item.total_height) * 100}%` : '5%',
                }">
                <span class="meter-value">{{ item.meter }} m</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </ChartWrapper>
</template>

<style lang="less" scoped>
.coal-storage {
  height: 94%;
  display: flex;
  flex-direction: column;
  margin-top: 18px;
  border-radius: 24px;
  background: rgba(0, 8, 10, 0.25);
  backdrop-filter: blur(5px);
  padding: 2% 0;
  box-sizing: border-box;
}

.coal-storage-container {
  display: flex;
  justify-content: space-around;
  align-items: center;
  width: 100%;
  flex: 1;
  min-height: 0;
  padding: 2% 2%;
  box-sizing: border-box;
  
  &:first-child {
    flex: 0 0 auto;
  }
  
  &:last-child {
    flex: 1 1 auto;
  }
}

.coal-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1vh;
  height: 100%;
}

.coal-item-meter {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  width: 60px;
  gap: 1vh;
  height: 100%;
}

.bunker-title {
  color: #ffffff;
  font-size: clamp(12px, 1.2vw, 16px);
  white-space: nowrap;
}

.weight-container {
  display: flex;
  align-items: center;
  gap: 4px;
}

.weight-value {
  font-size: clamp(18px, 1.8vw, 24px);
  font-family: 'Arial', sans-serif;
  font-weight: bold;
  color: #00bfff;
  // text-shadow: 0 0 10px currentColor;
}

.weight-unit {
  color: #ffffff;
  font-size: clamp(12px, 1.2vw, 16px);
}

.bunker-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  flex: 1;
  min-height: 0;
}

.bunker-background {
  width: 100%;
  flex: 1;
  min-height: 120px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 100px 100px 25px 25px;
  position: relative;
  overflow: hidden;
}

.bunker-level {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  background: linear-gradient(180deg, #62f66a 0%, rgba(6, 135, 246, 0.5) 100%);
  border-radius: 26px 26px 0 0;
  transition: height 0.3s ease;
  display: flex;
  justify-content: center;
  align-items: center;
}

.meter-value {
  color: white;
  font-size: clamp(12px, 1vw, 14px);
  font-weight: bold;
  position: absolute;
  top: -30px;
}

.weight-label {
  color: #39ffa1;
  font-size: clamp(12px, 1vw, 14px);
  font-weight: bold;
  margin-top: 8px;
}

.bunker-name {
  color: rgba(255, 255, 255, 0.8);
  font-size: clamp(12px, 1.2vw, 16px);
  margin-top: 8px;
}
</style>
