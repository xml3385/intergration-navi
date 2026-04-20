<script lang="ts" setup>
import { onMounted, ref, onUnmounted } from 'vue'
import ChartWrapper from '../ChartWrapper.vue'
import { panelHttp } from '@/utils/axios/index.ts'

interface BunkerWeight {
  bunker_name: string
  weight: number
}

interface BunkerMeter {
  bunker_name: string
  meter: number
  total_height?: string
}

interface StoreWeight {
  '末原煤棚储量': number
  '煤泥棚储量': number
}

const bunkerData = ref<Array<{
  name: string
  weight: number
  meter: number
  totalHeight?: number
  percentage: number
}>>([])
let timer: NodeJS.Timer | null = null

const fetchData = async () => {
  try {
    const [weightRes, meterRes, storeRes] = await Promise.all([
      panelHttp.get('/v1.0/smc/wp/bunker/bunker_weight'),
      panelHttp.get('/v1.0/smc/wp/bunker/bunker_meter'),
      panelHttp.get('/v1/smc/wp/production/low_coal_store')
    ])

    if (weightRes.data?.data && meterRes.data?.data && storeRes.data?.data) {
      // 处理煤仓数据
      const bunkerItems = weightRes.data.data
        .filter((item: BunkerWeight) => !['末原煤棚', '煤泥棚'].includes(item.bunker_name))
        .map((item: BunkerWeight) => {
          const meterInfo = meterRes.data.data.find(
            (m: BunkerMeter) => m.bunker_name === item.bunker_name
          )
          const totalHeight = meterInfo?.total_height ? Number(meterInfo.total_height) : undefined
          const meter = meterInfo?.meter || 0
          return {
            name: item.bunker_name,
            weight: item.weight,
            meter,
            totalHeight,
            percentage: totalHeight ? (meter / totalHeight) * 100 : 60
          }
        })

      // 处理煤棚数据
      const storeData = storeRes.data.data[0] as StoreWeight
      bunkerItems.push(
        { 
          name: '末原煤棚', 
          weight: storeData['末原煤棚储量'],
          meter: meterRes.data.data.find(d =>d.bunker_name==='末原煤棚').meter,
          percentage: 0
        },
        { 
          name: '煤泥棚', 
          weight: storeData['煤泥棚储量'],
          meter: meterRes.data.data.find(d =>d.bunker_name==='煤泥棚').meter,
          percentage: 0
        }
      )

      bunkerData.value = bunkerItems
    }
  } catch (error) {
    console.error('获取数据失败:', error)
  }
}

onMounted(() => {
  fetchData()
  timer = setInterval(fetchData, 60 * 60 * 1000) // 每分钟更新一次
})

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
})
</script>

<template>
  <ChartWrapper title="煤仓储量监控" chartName="coal-sum" widthRatio="20%" heightRatio="20%">
    <div class="coal-container">
      <div 
        v-for="item in bunkerData" 
        :key="item.name" 
        class="coal-item"
      >
        <div class="coal-image">
          <div class="progress-bar">
            <div 
              class="progress" 
              :style="{ height: item.percentage + '%' }"
            ></div>
            <div 
              class="meter-label"
              :style="{ bottom: item.percentage + '%' }"
            >
              {{ item.meter.toFixed(2) }}m
            </div>
          </div>
        </div>
        <div class="coal-info">
          <div class="name">{{ item.name }}</div>
          <div class="weight">{{ item.weight.toFixed(0) }}吨</div>
        </div>
      </div>
    </div>
  </ChartWrapper>
</template>

<style lang="less" scoped>
.coal-container {
  display: flex;
  justify-content: space-evenly;
  height: 100%;
  width: 100%;
  border-radius: 16px;
  opacity: 1;
  background: rgba(0, 8, 10, 0.25);

  .coal-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-evenly;
    width: 80px;

    .coal-info {
      height: 30%;
      font-family: 'Arial', sans-serif;
      font-size: 12px;
      font-weight: 500;
      line-height: normal;
      letter-spacing: 0em;
      font-variation-settings: "opsz" auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      .name {
        color: #fff;
        font-size: 12px;
        margin-bottom: 2px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        width: 100%;
      }

      .weight {
        color: #48BCFF;
        font-size: 12px;
      }
    }

    .coal-image {
      width: 100%;
      height: 65%;

      .progress-bar {
        width: 50%;
        margin-left: 25%;
        height: 100%;
        background: rgba(255, 255, 255, 0.1);
        border-radius: 12px;
        position: relative;

        .progress {
          position: absolute;
          bottom: 0; /* 使蓝色在底部 */
          left: 0;
          width: 100%;
          background: #0080FF; /* 进度条颜色 */
          transition: height 0.3s ease;
          border-radius: 12px;
        }

        .meter-label {
          position: absolute;
          color: #fff;
          font-size: 12px;
          white-space: nowrap;
        }
      }
    }
  }
}
</style>
