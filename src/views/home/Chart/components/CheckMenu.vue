<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from 'vue'
import ChartWrapper from '../ChartWrapper.vue'
import { panelHttp } from '@/utils/axios/index.ts'

interface RiskInfo {
  areaname: string
  riskgrade: string
  stat_time: string
  state: string
}

const riskData = ref<RiskInfo[]>([])
const scrollRef = ref<HTMLElement>()
let scrollTimer: NodeJS.Timeout | null = null
let updateTimer: NodeJS.Timeout | null = null
let isHovering = ref(false)
let currentScrollTop = 0 // 保存当前滚动位置

// 风险等级颜色映射
const riskGradeColors: Record<string, string> = {
  '重大风险': '#F56C6C',
  '较大风险': '#E6A23C',
  '一般风险': '#E6E23C',
  '低风险': '#409EFF'
}

// 获取数据
const fetchData = async () => {
  try {
    const res = await panelHttp.get('/v1.0/smc/wp/safety/risk_info')
    if (res.data?.data) {
      riskData.value = res.data.data
    }
  } catch (error) {
    console.error('获取数据失败:', error)
  }
}

// 自动滚动
const startScroll = () => {
  const scrollElement = scrollRef.value
  if (!scrollElement || isHovering.value) return

  scrollTimer = setInterval(() => {
    currentScrollTop++
    scrollElement.scrollTop = currentScrollTop
    
    // 当滚动到底部时重置
    if (currentScrollTop >= (scrollElement.scrollHeight - scrollElement.clientHeight)) {
      currentScrollTop = 0
      scrollElement.scrollTop = 0
    }
  }, 50)
}

// 停止滚动
const stopScroll = () => {
  if (scrollTimer) {
    clearInterval(scrollTimer)
    scrollTimer = null
    // 保存停止时的位置
    currentScrollTop = scrollRef.value?.scrollTop || 0
  }
}

// 鼠标悬停处理
const handleMouseEnter = () => {
  isHovering.value = true
  stopScroll()
}

const handleMouseLeave = () => {
  isHovering.value = false
  startScroll() // 从保存的位置继续滚动
}

// 开始定时更新数据
const startUpdateTimer = () => {
  fetchData() // 立即执行一次
  updateTimer = setInterval(fetchData, 6 * 60 * 60 * 1000) // 每6小时更新一次
}

onMounted(() => {
  startUpdateTimer()
  startScroll()
})

onUnmounted(() => {
  stopScroll()
  if (updateTimer) {
    clearInterval(updateTimer)
    updateTimer = null
  }
})
</script>

<template>
  <ChartWrapper title="近30天风险检查清单" chartName="check-menu" widthRatio="20%" heightRatio="20%">
    <div style="display:flex;justify-content: space-around;margin-bottom: 10px;">
      <div class="header-item" >地点</div>
      <div class="header-item" >检查时间</div>
      <div class="header-item" >风险等级</div>
      <div class="header-item" >状态</div>
    </div>
    <div 
      ref="scrollRef" 
      class="table-container"
      @mouseenter="handleMouseEnter"
      @mouseleave="handleMouseLeave">
      <el-table
        :data="riskData"
        style="width: 100%"
        :show-header="false">
        <el-table-column 
          label="地点" 
          align="center">
          <template #default="scope">
            <span class="location">{{ scope.row.areaname }}</span>
          </template>
        </el-table-column>
        <el-table-column 
          label="检查时间" 
          align="center">
          <template #default="scope">
            <span class="time">{{ scope.row.stat_time }}</span>
          </template>
        </el-table-column>
        <el-table-column 
          prop="riskgrade" 
          align="center">
          <template #default="scope">
            <span :style="{ color: riskGradeColors[scope.row.riskgrade] }">
              {{ scope.row.riskgrade }}
            </span>
          </template>
        </el-table-column>
        <el-table-column 
          prop="state" 
          align="center">
          <template #default="scope">
            <span :style="{ color: scope.row.state === '在用' ? 'green' : 'inherit' }">
              {{ scope.row.state }}
            </span>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </ChartWrapper>
</template>

<style lang="less" scoped>
  .header-item {
    font-family: 'Arial', sans-serif;
font-size: 10px;
font-weight: 500;
line-height: normal;
letter-spacing: 0em;
font-variation-settings: "opsz" auto;
color: rgba(255, 255, 255, 1);
  }
.table-container {
  overflow: hidden;
  width:100%;
  height:calc(100% - 20px);
  border-radius: 16px;
      opacity: 1;
      background: rgba(0, 8, 10, 0.25);

  :deep(.el-table) {
    background-color: transparent;
    
    tr{
      background-color:transparent;
    }
    .cell {
      padding: 0;
      text-align: center;
      font-size: 12px;
    }

    &::before {
      display: none;
    }

    .el-table__inner-wrapper::before {
      display: none;
    }

    .el-table__body-wrapper {
      background-color: transparent;
      overflow: hidden;
      tr {
        
        &:hover > td {
        }
        
        td {
          background-color: transparent;
          padding: 2px;
          color: #fff;
          text-align: center;
        }
      }
    }
  }
}

.location {
  font-size: 12px;
  color: #fff;
  text-align: center;
}

.time {
  font-size: 12px;
  color: #fff;
  text-align: center;
}
</style>
