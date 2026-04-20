<script lang="ts" setup>
import { computed, ref } from 'vue'
import { useDeviceData } from '@/store/useDeviceData'
import { Plus, Edit, Delete } from '@element-plus/icons-vue'
import ControllerModal from './Modal/ControllerModal.vue'
import ArcTag from './arcTag/index.vue'
import SubTable from './SubTable/index.vue'
import DeviceModal from './Modal/DeviceModal.vue'
import { useWindowSize } from '@vueuse/core'

const deviceTableStore = useDeviceData()
const tableData = computed(() => {
  return deviceTableStore.deviceData
})
const controllerName = ref('')
const controllerModalDom = ref()
const deviceModalDom = ref()
const { height: windowHeight } = useWindowSize()

function clickAddController() {
  controllerModalDom.value?.showDialog()
}

function deleteDevice(id: number) {
  deviceTableStore.deleteDevice(id)
}

function clickAddDevice(id: number) {
  deviceModalDom.value?.showDialog(id)
}
</script>

<template>
  <div class="device">
    <div class="table-form">
      <div class="search-form">
        <div class="search-item">
          <span class="top-span">控制器名称：</span>
          <el-input
            class="input-item"
            v-model:value="controllerName"
            size="small"
            placeholder="请输入控制器名称" />
        </div>
        <div class="button-wrapper">
          <el-button class="device-button" size="small">重置</el-button>
          <el-button class="device-button" size="small" type="primary">搜索</el-button>
          <el-button
            @click="clickAddController"
            class="device-button"
            :icon="Plus"
            size="small"
            type="primary">
            新增控制器
          </el-button>
        </div>
      </div>
    </div>
    <el-table row-key="id" :data="tableData" class="device-table" :max-height="windowHeight - 240">
      <el-table-column fixed type="expand">
        <template #default="scope">
          <SubTable class="ml-48px" :controllerId="scope.row.id" />
        </template>
      </el-table-column>

      <el-table-column fixed prop="id" label="ID" width="50" />
      <el-table-column prop="controllerName" label="控制器名称" show-overflow-tooltip />
      <el-table-column prop="controllerIP" label="控制器IP" width="140" />
      <el-table-column prop="controllerPort" label="控制器端口" width="100" />
      <el-table-column prop="framework" label="架构" width="100">
        <template #default="scope">
          <div v-if="scope.row.framework">
            <ArcTag :label="scope.row.framework" color="#47C4F7" />
          </div>
          <div v-else>-</div>
        </template>
      </el-table-column>
      <el-table-column prop="cpu" label="CPU型号" width="180">
        <template #default="scope">
          <div>
            {{ scope.row.cpu ?? '-' }}
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="memory" label="内存大小" width="80">
        <template #default="scope">
          <div>
            {{ scope.row.memory ?? '-' }}
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="disk" label="磁盘大小" width="80">
        <template #default="scope">
          <div>
            {{ scope.row.disk ?? '-' }}
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="status" label="运行状态" width="80">
        <template #default="scope">
          <el-tag v-if="scope.row.status === 1" type="success" size="small" effect="dark">
            在线
          </el-tag>
          <div v-else>-</div>
        </template>
      </el-table-column>
      <el-table-column fixed="right" label="操作" width="180">
        <template #default="{ row: { id } }">
          <el-button
            @click="clickAddDevice(id)"
            class="mr-12px"
            type="primary"
            size="small"
            :icon="Plus">
            新建设备
          </el-button>
          <el-icon class="operate-icon mr-12px" size="18"><Edit /></el-icon>

          <el-popconfirm title="确认删除该控制器吗?" @confirm="deleteDevice(id)">
            <template #reference>
              <el-icon class="operate-icon cursor-pointer" size="18"><Delete /></el-icon>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
  </div>

  <ControllerModal ref="controllerModalDom" />
  <DeviceModal ref="deviceModalDom" />
</template>

<style lang="less" scoped>
.device {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 24px;

  .table-form {
    position: relative;
    border-bottom: 1px solid #444;
    margin-bottom: 24px;

    .search-form {
      font-size: 14px;
      color: #a3a6ad;
      display: flex;
      margin-bottom: 12px;

      .input-item {
        width: 200px;
      }

      .button-wrapper {
        position: absolute;
        right: 0;
        bottom: 12px;
        .device-button {
          width: 100px;
        }
      }
    }
  }

  .operate-icon {
    vertical-align: middle;
  }
}
</style>
