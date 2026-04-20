<script lang="ts" setup>
import { ref } from 'vue'
import { Search, Plus } from '@element-plus/icons-vue'
import { max } from 'lodash'

interface DataItem {
  id: number
  name: string
  description: string
  code: number
  startAddr: number
  dataType: string
  registerCount: number
  byteLib: string
  ct: number
  pt: number
  factor: number
  offset: number
  editable: boolean
}

function generateDateItem(index: number) {
  return {
    id: index,
    name: 'tag' + index,
    description: 'description' + index,
    code: 3,
    startAddr: index,
    dataType: 'UINT 16',
    registerCount: 1,
    byteLib: 'ABCD',
    ct: 1,
    pt: 1,
    factor: 1,
    offset: 1,
    editable: false,
  }
}

const initData = new Array(10)
  .fill(0)
  .map((_, index) => generateDateItem(index))
  .reverse()
const tableData = ref<DataItem[]>(initData)
const editRows = ref<DataItem[]>([])

function showEdit(row: DataItem) {
  row.editable = true
  editRows.value.push(row)
}

function save() {
  editRows.value.forEach((row) => {
    row.editable = false
  })
  editRows.value = []
}

function deleteItems() {
  editRows.value.forEach((row) => {
    tableData.value = tableData.value.filter((item) => item.id !== row.id)
  })
  editRows.value = []
}

function addOneLine() {
  const index = (max(tableData.value.map((item) => item.id)) ?? 0) + 1
  tableData.value.unshift(generateDateItem(index))
}

function addTenLine() {
  const index = (max(tableData.value.map((item) => item.id)) ?? 0) + 1
  for (let i = 0; i < 10; i++) {
    tableData.value.unshift(generateDateItem(index + i))
  }
}
</script>

<template>
  <div>
    <div class="measure-header mb-16px">
      <el-input style="width: 240px" placeholder="请输入" :suffix-icon="Search" />
      <div class="measure-buttons">
        <el-button type="primary" :icon="Plus" @click="addOneLine">新增</el-button>
        <el-button type="primary" :icon="Plus" @click="addTenLine">新增十行</el-button>
        <el-button @click="save">保存</el-button>
        <el-button @click="deleteItems">删除</el-button>
      </div>
    </div>
    <el-table :height="500" @row-dblclick="showEdit" size="small" :data="tableData" row-key="id">
      <el-table-column prop="id" label="序号"></el-table-column>
      <el-table-column prop="name" label="名称">
        <template #default="scope">
          <div v-if="scope.row.editable">
            <el-input size="small" v-model="scope.row.name"></el-input>
          </div>
          <span v-else>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="description" show-overflow-tooltip label="描述">
        <template #default="scope">
          <div v-if="scope.row.editable">
            <el-input size="small" v-model="scope.row.description"></el-input>
          </div>
          <span v-else>{{ scope.row.description }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="code" label="功能码">
        <template #default="scope">
          <div v-if="scope.row.editable">
            <el-input size="small" v-model="scope.row.code"></el-input>
          </div>
          <span v-else>{{ scope.row.code }}</span>
        </template>
      </el-table-column>

      <el-table-column prop="startAddr" label="起始地址">
        <template #default="scope">
          <div v-if="scope.row.editable">
            <el-input size="small" v-model="scope.row.startAddr"></el-input>
          </div>
          <span v-else>{{ scope.row.startAddr }}</span>
        </template>
      </el-table-column>

      <el-table-column prop="dataType" label="数据类型">
        <template #default="scope">
          <div v-if="scope.row.editable">
            <el-input size="small" v-model="scope.row.dataType"></el-input>
          </div>
          <span v-else>{{ scope.row.dataType }}</span>
        </template>
      </el-table-column>

      <el-table-column prop="registerCount" label="寄存器个数">
        <template #default="scope">
          <div v-if="scope.row.editable">
            <el-input size="small" v-model="scope.row.registerCount"></el-input>
          </div>
          <span v-else>{{ scope.row.registerCount }}</span>
        </template>
      </el-table-column>

      <el-table-column prop="byteLib" label="字节库">
        <template #default="scope">
          <div v-if="scope.row.editable">
            <el-input size="small" v-model="scope.row.byteLib"></el-input>
          </div>
          <span v-else>{{ scope.row.byteLib }}</span>
        </template>
      </el-table-column>

      <el-table-column prop="ct" label="ct">
        <template #default="scope">
          <div v-if="scope.row.editable">
            <el-input size="small" v-model="scope.row.ct"></el-input>
          </div>
          <span v-else>{{ scope.row.ct }}</span>
        </template>
      </el-table-column>

      <el-table-column prop="pt" label="pt">
        <template #default="scope">
          <div v-if="scope.row.editable">
            <el-input size="small" v-model="scope.row.pt"></el-input>
          </div>
          <span v-else>{{ scope.row.pt }}</span>
        </template>
      </el-table-column>

      <el-table-column prop="factor" label="factor">
        <template #default="scope">
          <div v-if="scope.row.editable">
            <el-input size="small" v-model="scope.row.factor"></el-input>
          </div>
          <span v-else>{{ scope.row.factor }}</span>
        </template>
      </el-table-column>

      <el-table-column prop="offset" label="offset">
        <template #default="scope">
          <div v-if="scope.row.editable">
            <el-input size="small" v-model="scope.row.offset"></el-input>
          </div>
          <span v-else>{{ scope.row.offset }}</span>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<style lang="less" scoped>
.measure-header {
  position: relative;
  height: 32px;
  .measure-buttons {
    position: absolute;
    right: 0;
    top: 0;
  }
}
</style>
