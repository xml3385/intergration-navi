<script lang="ts" setup>
import { ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useSelectedAlert } from '@/store/useSelectedAlert'
import { processAlert } from '@/api/home'
import { ElMessage } from 'element-plus'

const selectedAlertStore = useSelectedAlert()
const { selectedAlert } = storeToRefs(selectedAlertStore)
const username = '蒋佳明'
const comments = ref('')
const loading = ref(false)

const getWorkingFaceText = (id: string | number | undefined) => {
  const faceMap: Record<string, string> = {
    '1': '井下泵站瓦斯抽采',
    '2': '主煤流3307',
    '3': '主运一部',
    '4': '二采区变电所',
    '5': '洗煤厂',
    '6': '主斜井',
    '7': '综采工作面'
  }
  return faceMap[String(id)] || id
}

const handleClose = () => {
  selectedAlertStore.dialogVisible = false
}

const handleAlert = async () => {
  // 校验 comment 非空
  if (!comments.value.trim()) {
    ElMessage.warning('请输入处理意见')
    return
  }

  loading.value = true
  try {
    await processAlert({
      id: selectedAlert.value?.id,
      processStatus: 1,
    })
    handleClose()
  } catch (error) {
    ElMessage.error('处理失败')
  } finally {
    loading.value = false
  }
}

watch(
  () => selectedAlertStore.dialogVisible,
  () => {
    comments.value = ''
  },
)
</script>

<template>
  <div class="alert-handle">
    <div class="info">
      <img class="image" src="@/assets/images/common/red-alert.png" width="36" />
      <div class="model-name mb-8px">
        {{ selectedAlert?.event }}
      </div>
      <div class="mb-8px">
        <span class="info-title">处理状态:</span>
        <span class="info-content" :class="{ unhandled: selectedAlert?.processStatus === 0 }">
          {{ selectedAlert?.processStatus === 0 ? '未处理' : '已处理' }}
        </span>
      </div>
      <div class="mb-8px">
        <span class="info-title">工作面:</span>
        <span class="info-content">{{ getWorkingFaceText(selectedAlert?.gzmId) }}</span>
      </div>
      <div class="mb-8px">
        <span class="info-title">报警时间:</span>
        <span class="info-content">{{ selectedAlert?.createTime }}</span>
      </div>
      <div class="mb-8px">
        <span class="info-title">报警ID:</span>
        <span class="info-content">{{ selectedAlert?.id }}</span>
      </div>
    </div>
    <div class="handle">
      <div class="handle-person">
        <span class="label">处理人</span>
        <div class="input-wrapper">
          <span class="username">{{ username }}</span>
        </div>
      </div>
      <div class="handle-opinion">
        <span class="label">处理意见</span>
        <div class="input-wrapper">
          <el-input type="textarea" v-model="comments" :rows="4" resize="none"></el-input>
        </div>
      </div>
      <div class="button-wrapper mt-24px">
        <el-button class="button" type="danger" @click="handleClose">忽略</el-button>
        <el-button :loading="loading" class="button" type="primary" @click="handleAlert">
          完成处理
        </el-button>
      </div>
    </div>
  </div>
</template>

<style lang="less" scoped>
.alert-handle {
  padding: 12px 0 0 0;
  .info {
    position: relative;
    padding: 24px 24px 12px 24px;
    border-radius: 8px;
    color: #fff;
    background: linear-gradient(to right, #593737, #222222);
    .image {
      position: absolute;
      top: 12px;
      right: 24px;
    }

    .model-name {
      font-size: 24px;
      margin-bottom: 18px;
      font-weight: 600;
    }

    .info-title {
      display: inline-block;
      font-size: 18px;
      width: 90px;
      margin-bottom: 2px;
    }

    .info-content {
      font-size: 18px;
    }
    .unhandled {
      color: #ff7575;
    }
  }

  .handle {
    margin-top: 24px;
    font-size: 18px;

    .handle-person,
    .handle-opinion {
      display: flex;
      margin-bottom: 24px;
    }

    .label {
      width: 100px;
      flex-shrink: 0;
    }

    .input-wrapper {
      flex: 1;

      .username {
        display: inline-block;
      }

      :deep(.el-textarea__inner) {
        min-height: 120px;
      }
    }
  }

  .button-wrapper {
    text-align: right;
  }
}
</style>
