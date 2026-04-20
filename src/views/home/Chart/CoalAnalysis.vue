<script lang="ts" setup>
import ChartWrapper from './ChartWrapper.vue'
import { panelHttp } from '@/utils/axios/index.ts'
import { ref, onMounted, onUnmounted, inject } from 'vue'

defineProps<{
  left?: boolean
}>()

interface CoalData {
  coal: string
  mt: number
  aad: number
  vad: number
  std: number
  qnet: number
}

const tableData = ref<CoalData[]>([])
const tableRef = ref<HTMLDivElement>()
const is16_9 = inject('is16_9', false)
const isSmall = inject('isSmall', false)

// 表格列配置
const columns = [
  {
    prop: 'coal',
    label: '品种',
    align: 'center',
  },
  {
    prop: 'mt',
    label: '全水分',
    align: 'center',
  },
  {
    prop: 'aad',
    label: '灰分',
    align: 'center',
  },
  {
    prop: 'vad',
    label: '挥发分',
    align: 'center',
  },
  {
    prop: 'std',
    label: '全硫',
    align: 'center',
  },
  {
    prop: 'qnet',
    label: '发热量',
    align: 'center',
  },
]

// 获取数据的函数
const fetchData = async () => {
  try {
    // Mock数据
    const mockData = [
      {
        coal: '优小粒',
        mt: 21.25,
        aad: 34.44,
        vad: 6.93,
        std: 0.41,
        qnet: 3544,
      },
      {
        coal: '末原煤',
        mt: 8.02,
        aad: 23.58,
        vad: 6.88,
        std: 0.36,
        qnet: 5681,
      },
      {
        coal: '洗中块',
        mt: 4.53,
        aad: 13.84,
        vad: 6.88,
        std: 0.37,
        qnet: 6877,
      },
      {
        coal: '洗末煤',
        mt: 8.58,
        aad: 9.75,
        vad: 7.05,
        std: 0.38,
        qnet: 6905,
      },
      {
        coal: '煤泥',
        mt: 23.1,
        aad: 37.24,
        vad: 6.82,
        std: 0.4,
        qnet: 3128,
      },
      {
        coal: '洗小块',
        mt: 4.69,
        aad: 13.78,
        vad: 7.12,
        std: 0.36,
        qnet: 6869,
      },
    ]

    // 处理数据，保留两位小数
    tableData.value = mockData.map((item: CoalData) => ({
      ...item,
      mt: Number(item.mt.toFixed(2)),
      aad: Number(item.aad.toFixed(2)),
      vad: Number(item.vad.toFixed(2)),
      std: Number(item.std.toFixed(2)),
      qnet: Number(item.qnet.toFixed(0)),
    }))
  } catch (error) {
    console.error('获取数据失败:', error)
    tableData.value = []
  }
}

// 设置定时器
let timer: NodeJS.Timeout | null = null

const startTimer = () => {
  fetchData() // 立即执行一次
  timer = setInterval(fetchData, 6 * 60 * 60 * 1000) // 每6小时执行一次
}

onMounted(() => {
  startTimer()
})

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
})

// 自动滚动相关
// let scrollTimer: NodeJS.Timeout | null = null
// let currentIndex = 0

// const startScroll = () => {
//   if (scrollTimer) return

//   scrollTimer = setInterval(() => {
//     if (!tableRef.value || tableData.value.length === 0) return

//     currentIndex = (currentIndex + 1) % tableData.value.length
//     const row = tableRef.value.querySelector(`.table-row:nth-child(${currentIndex + 2})`)
//     if (row) {
//       row.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
//     }
//   }, 3000)
// }

// const stopScroll = () => {
//   if (scrollTimer) {
//     clearInterval(scrollTimer)
//     scrollTimer = null
//   }
// }

// onMounted(() => {
//   startScroll()
// })

// onUnmounted(() => {
//   stopScroll()
// })
</script>

<template>
  <ChartWrapper title="煤质分析" chartName="coal-analysis" :left="left">
    <div class="coal-analysis-wrapper">
      <div ref="tableRef" class="native-table" :class="{ 'table-small': isSmall }">
        <!-- 表头 -->
        <div class="table-header">
          <div
            v-for="col in columns"
            :key="col.prop"
            class="table-cell header-cell"
            :class="{ 'header-cell_16_9': is16_9 }">
            {{ col.label }}
          </div>
        </div>

        <!-- 表体 -->
        <div class="table-body">
          <div v-for="(row, index) in tableData" :key="index" class="table-row">
            <div
              v-for="col in columns"
              :key="col.prop"
              class="table-cell body-cell"
              :class="{ 'coal-name': col.prop === 'coal', 'body-cell_16_9': is16_9 }">
              {{ row[col.prop as keyof CoalData] }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </ChartWrapper>
</template>

<style lang="less" scoped>
.coal-analysis-wrapper {
  margin-top: 5%;
  padding-top: 5%;
  width: 100%;
  height: 88%;
  border-radius: 16px;
  opacity: 1;
  background: rgba(0, 8, 10, 0.25);

  .native-table {
    width: 100%;
    display: flex;
    flex-direction: column;
    margin-top: 0.6%;
    background-color: transparent;
  }

  .table-header {
    display: flex;
    width: 100%;
    flex-shrink: 0;
    margin-bottom: 4%;
  }

  .table-body {
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 1;
    overflow-y: auto;
    overflow-x: hidden;

    &::-webkit-scrollbar {
      width: 4px;
    }

    &::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.2);
      border-radius: 2px;
    }

    &::-webkit-scrollbar-track {
      background: transparent;
    }
  }

  .table-row {
    display: flex;
    width: 100%;
    flex-shrink: 0;
    transition: all 0.3s;

    border-radius: 16px;
    // background: rgba(0, 8, 10, 0.25);
  }

  .table-cell {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    min-width: 40px;
  }

  .header-cell {
    color: rgba(255, 255, 255, 1);
    font-weight: 500;
    font-size: 14px;
    height: 32px;
  }

  .header-cell_16_9 {
    font-size: 0.8vw;
    height: 2%;
  }

  .body-cell {
    font-family: Arial, sans-serif;
    font-size: 14px;
    font-weight: bold;
    line-height: normal;
    text-align: center;
    letter-spacing: 0em;
    color: #48bcff;
    height: 32px;
  }

  .body-cell_16_9 {
    font-size: 0.8vw;
    height: 2%;
  }

  .coal-name {
    color: #fff;
    font-weight: 500;
  }
}
</style>
