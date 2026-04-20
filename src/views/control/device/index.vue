<script lang="ts" setup>
import { ref, watch, computed, onMounted, onUnmounted } from 'vue'
import ControllerModal from './Modal/ControllerModal.vue'
import DeviceModal from './Modal/DeviceModal.vue'
import { useWindowSize } from '@vueuse/core'
import { getPointTable, getDevAttrsByContTabRtuid, getRedisTimeVal } from '@/api/pointTable'
import { formatTime } from '@/utils/time'

const tableData = ref<any[]>([])
const tableName = ref('eip_asmb')
const tableId = ref('')
const selectData = ref<{ id: string; name: string }[]>([])
const { height: windowHeight } = useWindowSize()

// 添加分页相关变量
const pagination = ref({
  currentPage: 1,
  pageSize: 20,
  total: 0,
})

// 修改为ref变量
const currentPageData = ref<any[]>([])

// 添加更新当前页数据的函数
function updateCurrentPageData() {
  const { currentPage, pageSize } = pagination.value
  const start = (currentPage - 1) * pageSize
  const end = start + pageSize
  currentPageData.value = tableData.value.slice(start, end)
}

// 修改分页处理函数
function handleCurrentChange(val: number) {
  pagination.value.currentPage = val
  updateCurrentPageData()
}

function handleSizeChange(val: number) {
  pagination.value.pageSize = val
  pagination.value.currentPage = 1
  updateCurrentPageData()
}

// 添加定时器引用
const timer = ref<number | null>(null)

async function getSelectData() {
  try {
    const res = await getPointTable(tableName.value)
    const data = res?.data?.data
    selectData.value = data
  } catch (error) {
    console.log(error)
  }
}

// 修改获取表格数据的函数
async function getTableData() {
  try {
    const res = await getDevAttrsByContTabRtuid({
      id: tableId.value,
      container_table_name: tableName.value,
    })
    const data = res?.data?.data
    tableData.value = data
    pagination.value.total = data?.length || 0
    updateCurrentPageData() // 更新当前页数据
  } catch (error) {
    console.log(error)
  }
}

async function getTimeAndValue(redisKey: string) {
  try {
    const res = await getRedisTimeVal(redisKey)
    return res?.data?.data
  } catch (error) {
    console.log(error)
  }
}

watch(
  tableName,
  async () => {
    await getSelectData()
    tableId.value = selectData.value?.[0]?.id || ''
  },
  { immediate: true },
)

watch(
  tableId,
  async () => {
    await getTableData()
  },
  { immediate: true },
)

function handleJump() {
  location.href = 'http://10.200.206.111:31080/monitors/table'
}

// 修改更新表格数据的函数
async function updateTableData() {
  if (currentPageData.value?.length === 0) return
  
  // 使用 Promise.all 等待所有异步操作完成
  await Promise.all(
    currentPageData.value.map(async (item, index) => {
      if (item.redis_key) {
        const res: any = await getTimeAndValue(item.redis_key)
        console.log(res)
        currentPageData.value[index] = {
          ...currentPageData.value[index],
          createTime: res?.[0].result?.[item.redis_key]?.time,
          value: res?.[0].result?.[item.redis_key]?.value
        }
      }
    })
  )

  currentPageData.value = [...currentPageData.value]
}

onMounted(() => {
  updateTableData()
  timer.value = setInterval(() => {
    updateTableData()
  }, 5000)
})

// 添加组件卸载时的清理函数
onUnmounted(() => {
  if (timer.value) {
    clearInterval(timer.value)
    timer.value = null
  }
})
</script>

<template>
  <div class="device">
    <div class="table-form">
      <div class="search-form">
        <div class="search-item">
          <el-select class="input-item mr-24px" v-model="tableName" clearable>
            <el-option
              v-for="item in ['plc_s7', 'eip_asmb', 'eip_class', 'eip_tag']"
              :key="item"
              :label="item"
              :value="item" />
          </el-select>
          <el-select class="input-item" v-model="tableId" clearable>
            <el-option
              v-for="item in selectData"
              :key="item.id"
              :label="item.name"
              :value="item.id" />
          </el-select>
        </div>
        <div class="button-wrapper">
          <el-button class="device-button" @click="getTableData">刷新</el-button>
          <el-button class="device-button" type="primary" @click="handleJump">跳转</el-button>
        </div>
      </div>
    </div>
    <el-table
      row-key="id"
      :data="currentPageData"
      class="device-table"
      :max-height="windowHeight - 280">
      <el-table-column prop="id" label="ID" />
      <el-table-column prop="name" label="名称" show-overflow-tooltip />
      <el-table-column prop="description" label="描述" show-overflow-tooltip />

      <el-table-column prop="field_type" label="数据类型" />
      <el-table-column prop="w_r" label="读写类型">
        <template #default="scope">
          <div v-if="scope.row.w_r === 3">
            <el-tag type="success" size="small" effect="dark">读写</el-tag>
          </div>
          <div v-else-if="scope.row.w_r === 1">
            <el-tag type="warning" size="small" effect="dark">只读</el-tag>
          </div>
          <div v-else>
            <el-tag size="small" effect="dark">只写</el-tag>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="redis_key" label="通讯状态主键" show-overflow-tooltip />
      <el-table-column prop="createTime" label="更新时间">
        <template #default="scope">
          <div>{{ formatTime(scope.row.createTime) ?? '-' }}</div>
        </template>
      </el-table-column>
      <el-table-column prop="value" label="实时值">
        <template #default="scope">
          <div>{{ scope.row.value ?? '-' }}</div>
        </template>
      </el-table-column>
    </el-table>
    <div class="pagination-wrapper">
      <el-pagination
        v-model:current-page="pagination.currentPage"
        v-model:page-size="pagination.pageSize"
        :page-sizes="[10, 20, 50, 100]"
        :total="pagination.total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        layout="total, sizes, prev, pager, next" />
    </div>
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

  .pagination-wrapper {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }
}
</style>
