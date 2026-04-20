<script lang="ts" setup>
import { ref } from 'vue'
import AlertItem from './AlertItem.vue'
import AlertHandle from './AlertHandle.vue'
import { useSelectedAlert } from '@/store/useSelectedAlert'
import logo from '@/assets/images/logos/logo-ai.png'

const selectedAlertStore = useSelectedAlert()
const activeTab = ref('details')

const handleClose = () => {
  selectedAlertStore.dialogVisible = false
}
</script>

<template>
  <el-dialog
    :model-value="selectedAlertStore.dialogVisible"
    @close="handleClose"
    width="600"
    :modal="false"
    draggable
    :close-on-click-modal="false">
    <template #header>
      <div><img class="logo-image" :src="logo" width="65" alt="" /></div>
    </template>
    <div>
      <el-tabs v-model="activeTab" class="alert-tabs">
        <el-tab-pane label="告警详情" name="details">
          <AlertHandle />
        </el-tab-pane>
        <el-tab-pane label="告警记录" name="history">
          <el-scrollbar style="height: 439px">
            <div>
              <AlertItem
                class="mb-12px"
                v-for="item in selectedAlertStore.alertList"
                :key="item.id"
                :id="item.id"
                :process-status="item.processStatus"
                :gzm-id="item.gzmId"
                :event="item.event"
                :create-time="item.createTime"
                @select-alert="activeTab = 'details'" />
            </div>
          </el-scrollbar>
        </el-tab-pane>
      </el-tabs>
    </div>
  </el-dialog>
</template>

<style lang="less" scoped>
.logo-image {
  position: absolute;
  top: -20px;
  left: 20px;
}

.alert-tabs {
  :deep(.el-tabs__header) {
    margin-bottom: 20px;
  }

  :deep(.el-tabs__nav) {
    width: 100%;
    display: flex;
    justify-content: center;
  }

  :deep(.el-tabs__item) {
    font-size: 16px;
    padding: 0 30px;
    height: 45px;
    line-height: 45px;
    font-weight: 500;

    &.is-active {
      font-weight: bold;
    }
  }
}
</style>
