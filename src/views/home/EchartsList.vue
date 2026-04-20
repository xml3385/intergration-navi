<script lang="ts" setup>
import { ref } from 'vue'
import { useShowLeftPart } from '@/store/useChartStatus'

const { setLeftPart } = useShowLeftPart()

// 开始拖拽时，保存被拖拽元素的信息
const handleDragStart = (e: DragEvent) => {
  const target = e.target as HTMLImageElement
  if (target) {
    e.dataTransfer?.setData('chartName', target.getAttribute('name') || '')
  }
}
const chartList = ref([
  {
    name: 'product-data',
    title: '生产指标',
    src: '/echarts/product-data.png',
  },
  {
    name: 'cost-data',
    title: '效能数据',
    src: '/echarts/cost-data.png',
  },
  // {
  //   name: 'alert-area',
  //   title: '报警区域分布',
  //   src: '/echarts/alert-area.jpg',
  // },
  // {
  //   name: 'device-data',
  //   title: '设备统计数据',
  //   src: '/echarts/device-data.jpg',
  // },
  // {
  //   name: 'alert-type',
  //   title: '报警类型分布',
  //   src: '/echarts/alert-type.jpg',
  // },
  {
    name: 'people-area',
    title: '井下人员区域分布',
    src: '/echarts/people-area.png',
  },
  // {
  //   name: 'risk-data',
  //   title: '安全风险管控统计',
  //   src: '/echarts/risk-data.jpg',
  // },
  // {
  //   name: 'risk-type',
  //   title: '矿井风险管控类别评估',
  //   src: '/echarts/risk-type.jpg',
  // },
  {
    name: 'coal-analysis',
    title: '煤质分析',
    src: '/echarts/coal-analysis.png',
  },
  {
    name: 'check-menu',
    title: '近30天风险检查清单',
    src: '/echarts/check-menu.png',
  },
  {
    name: 'base-msg',
    title: '人员信息',
    src: '/echarts/base-msg.png',
  },
  {
    name: 'coal-sum',
    title: '煤仓储量监控',
    src: '/echarts/coal-sum.png',
  },
  {
    name: 'risk-sum',
    title: '矿井安全风险管控统计',
    src: '/echarts/risk-sum.png',
  }
])
</script>

<template>
  <div class="echarts-list">
    <div class="echarts-list-header">
      <div class="text-center">图表列表</div>
    </div>

    <div class="echarts-list-content">
      <div class="echarts-item" v-for="item in chartList" :key="item.name">
        <div class="chart-card">
          <img
            :name="item.name"
            :src="item.src"
            alt="图表"
            class="chart-image"
            draggable="true"
            @dragstart="handleDragStart" />
          <div class="chart-title">
            <i class="el-icon-warning-outline"></i>
            {{ item.title }}
          </div>
        </div>
      </div>
    </div>

    <div class="echarts-list-footer">
      <el-button type="primary" @click="() => setLeftPart(false)" class="collapse-btn">
        收起
      </el-button>
    </div>
  </div>
</template>

<style lang="less" scoped>
.echarts-list {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: #000;

  .echarts-list-header {
    height: 50px;
    line-height: 50px;
    background-color: #1a1a1a;
    border-bottom: 1px solid #333;
    flex-shrink: 0;
  }

  .echarts-list-content {
    flex: 1;
    overflow-y: auto;
    padding: 16px;

    // 设置滚动条样式
    &::-webkit-scrollbar {
      width: 6px;
    }

    &::-webkit-scrollbar-thumb {
      background-color: #333;
      border-radius: 3px;
    }

    &::-webkit-scrollbar-track {
      background-color: #1a1a1a;
    }

    .echarts-item {
      text-align: center;
      margin-bottom: 20px;

      .chart-card {
        background: linear-gradient(145deg, #1a1a1a, #222);
        border-radius: 8px;
        padding: 8px;
        transition: all 0.3s ease;
        border: 1px solid #333;
        overflow: hidden;

        &:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
          border-color: #666;
        }

        .chart-image {
          width: 100%;
          height: auto; /* 自适应高度 */
          object-fit: cover; /* 保持宽高比 */
          margin-bottom: 8px;
          border-radius: 4px;
          border: 1px solid #444;
          cursor: grab;
        }

        .chart-title {
          color: #fff;
          font-size: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;

          i {
            font-size: 16px;
            color: #409eff;
          }
        }
      }
    }
  }

  .echarts-list-footer {
    padding: 16px;
    background-color: #1a1a1a;
    border-top: 1px solid #333;
    flex-shrink: 0;

    .collapse-btn {
      width: 100%;
      height: 36px;
    }
  }
}
</style>
