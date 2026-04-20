<script lang="ts" setup>
import ChartWrapper from '../ChartWrapper.vue'
</script>

<template>
  <ChartWrapper title="设备统计数据" chartName="device-data">
    <div class="echarts my-24px">
      <div class="device-item mb-24px">
        <div class="divice-text mb-8px">
          <div class="device-item-data mr-36px">
            <span class="text-24px">80/</span>
            <span class="text-gray-400 text-13px">90</span>
          </div>
          <div class="device-item-name text-gray-400 text-13px">在线设备数/总数</div>
        </div>
        <div class="progress">
          <el-progress
            :percentage="(80 / 95) * 100"
            color="#0A0"
            :show-text="false"
            :stroke-width="3" />
        </div>
      </div>
      <div class="device-item mb-24px">
        <div class="divice-text mb-8px">
          <div class="device-item-data mr-36px">
            <span class="text-24px">85/</span>
            <span class="text-gray-400 text-13px">40/10</span>
          </div>
          <div class="device-item-name text-gray-400 text-13px">绑定设备数/算法总数/为绑定数</div>
        </div>
        <div class="progress">
          <el-progress
            :percentage="(80 / 90) * 100"
            color="#0A0"
            :show-text="false"
            :stroke-width="3" />
        </div>
      </div>
      <div class="device-item">
        <div class="divice-text mb-8px">
          <div class="device-item-data mr-36px">
            <span class="text-24px">5/</span>
            <span class="text-gray-400 text-13px">90/95</span>
          </div>
          <div class="device-item-name text-gray-400 text-13px">未处理/已处理/报警总数</div>
        </div>
        <div class="progress">
          <el-progress
            :percentage="(5 / 95) * 100"
            color="#A00"
            :show-text="false"
            :stroke-width="3" />
        </div>
      </div>
    </div>
  </ChartWrapper>
</template>

<style lang="less" scoped>
.echarts {
  width: 300px;
}
.divice-text {
  display: flex;
  align-items: center;

  .device-item-name {
    position: relative;
    top: 5px;
  }
}
</style>
