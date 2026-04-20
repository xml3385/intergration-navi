<script lang="ts" setup>
import { useSubDeviceData } from '@/store/useSubDeviceData'
import { computed } from 'vue'
import { Edit, Delete, Connection } from '@element-plus/icons-vue'
import ArcTag from '../arcTag/index.vue'

const props = defineProps<{
  controllerId: number
}>()

const subDeviceData = useSubDeviceData()
const tableData = computed(() => {
  return subDeviceData.getSubDeviceData(props.controllerId)
})

function deleteDevice(id: number) {
  subDeviceData.deleteDevice(id)
}
</script>

<template>
  <el-table row-key="id" :data="tableData">
    <el-table-column fixed prop="id" label="ID" width="100" />
    <el-table-column prop="deviceName" label="设备名称" show-overflow-tooltip width="180" />
    <el-table-column prop="deviceScene" label="设备场景" width="140" />
    <el-table-column prop="protocol" label="协议类" width="100">
      <template #default="scope">
        <ArcTag :label="scope.row.protocol" color="#47C4F7" />
      </template>
    </el-table-column>
    <el-table-column prop="url" label="url" width="180" />
    <el-table-column prop="deviceType" label="设备类型" width="180" />
    <el-table-column prop="workStatus" label="工作状态" width="180">
      <template #default="scope">
        <div>{{ scope.row.workStatus ?? '-' }}</div>
      </template>
    </el-table-column>
    <el-table-column prop="deviceStatus" label="设备状态" width="180">
      <template #default="scope">
        <div>{{ scope.row.deviceStatus ?? '-' }}</div>
      </template>
    </el-table-column>
    <el-table-column fixed="right" label="操作" width="280">
      <template #default="{ row: { id } }">
        <el-button size="small" color="#384A5E" :icon="Connection">测点</el-button>
        <el-button class="mr-12px" size="small" color="#384A5E">配置服务</el-button>
        <el-icon class="operate-icon mr-12px" size="18"><Edit /></el-icon>
        <el-popconfirm title="确认删除该设备吗?" @confirm="deleteDevice(id)">
          <template #reference>
            <el-icon class="operate-icon cursor-pointer" size="18"><Delete /></el-icon>
          </template>
        </el-popconfirm>
      </template>
    </el-table-column>
  </el-table>
</template>

<style lang="less" scoped>
.operate-icon {
  vertical-align: middle;
}
</style>
