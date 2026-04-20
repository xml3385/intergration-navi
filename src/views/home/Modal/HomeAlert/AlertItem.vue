<script lang="ts" setup>
import { useSelectedAlert } from '@/store/useSelectedAlert'

const props = defineProps<{
  id: number
  processStatus: 0 | 1
  gzmId: string
  event: string
  createTime: string
}>()
const selectedAlertStore = useSelectedAlert()
const emit = defineEmits(['selectAlert'])

function handleSelectAlert() {
  selectedAlertStore.setSelectedAlert(
    selectedAlertStore.alertList.find((item) => item.id === props.id),
  )
  emit('selectAlert', props.id)
}
</script>

<template>
  <div
    class="alert-item"
    :class="{ 'red-bg': processStatus === 0, 'grey-bg': processStatus === 1 }">
    <div class="mr-16px">
      <img v-if="processStatus === 0" src="@/assets/images/common/red-alert.png" width="32" />
      <img v-if="processStatus === 1" src="@/assets/images/common/grey-alert.png" width="32" />
    </div>
    <div class="alert-content">
      <div class="name mb-8px">{{ event }}</div>
      <div class="description">{{ createTime }}</div>
    </div>
    <div class="mr-16px">
      <el-button
        @click="handleSelectAlert"
        class="alert-button"
        v-if="processStatus === 0"
        type="primary">
        处理
      </el-button>
      <el-button class="alert-button" v-if="processStatus === 1" disabled color="#303030">
        已处理
      </el-button>
    </div>
  </div>
</template>

<style lang="less" scoped>
.alert-item {
  display: flex;
  box-sizing: border-box;
  height: 65px;
  padding: 0 12px;
  border-radius: 8px;
  align-items: center;
  background: rgba(85, 85, 85, 0.4);

  .alert-content {
    flex: 1;
    width: 148px;

    .name {
      overflow: hidden;
      color: #fff;
      font-size: 16px;
      text-wrap: nowrap;
      text-overflow: ellipsis;
    }
    .description {
      overflow: hidden;
      color: #bfbfbf;
      font-size: 14px;
    }
  }

  .alert-button {
    width: 80px;
    border-radius: 24px;
  }
}

.red-bg {
  background: linear-gradient(to right, #593737, #222222);
}
</style>
