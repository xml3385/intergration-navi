<script lang="ts" setup>
import { ref } from 'vue'
import { Transfer, Table, ConfigProvider, theme } from 'ant-design-vue'
import { difference } from 'lodash'
import zhCN from 'ant-design-vue/es/locale/zh_CN'

defineProps<{
  dataSource: any[]
  tableColumns: any[]
}>()

const targetKeys = ref<any[]>([])

const getRowSelection = ({ selectedKeys, onItemSelectAll, onItemSelect }: Record<string, any>) => {
  return {
    onSelectAll(selected: boolean, selectedRows: Record<string, any | boolean>[]) {
      const treeSelectedKeys = selectedRows.map(({ key }) => key)
      const diffKeys = selected
        ? difference(treeSelectedKeys, selectedKeys)
        : difference(selectedKeys, treeSelectedKeys)
      onItemSelectAll(diffKeys, selected)
    },
    onSelect({ key }: Record<string, any>, selected: boolean) {
      onItemSelect(key, selected)
    },
    selectedRowKeys: selectedKeys,
  }
}
</script>

<template>
  <ConfigProvider
    :theme="{
      algorithm: theme.darkAlgorithm,
      token: { colorPrimary: '#409EFF' },
    }"
    :locale="zhCN">
    <Transfer
      class="transfer"
      v-model:target-keys="targetKeys"
      :data-source="dataSource"
      :row-key="(record) => record.id"
      :show-select-all="true"
      :operations="['绑定', '解除绑定']">
      <template #children="{ filteredItems, selectedKeys, onItemSelectAll, onItemSelect }">
        <Table
          :row-selection="
            getRowSelection({
              selectedKeys,
              onItemSelectAll,
              onItemSelect,
            })
          "
          :pagination="{ pageSize: 10 }"
          :columns="tableColumns"
          :data-source="filteredItems"
          size="small"
          :custom-row="
            ({ key }) => ({
              onClick: () => {
                onItemSelect(key, !selectedKeys.includes(key))
              },
            })
          " />
      </template>
    </Transfer>
  </ConfigProvider>
</template>

<style lang="less" scoped>
.transfer {
  min-height: 450px;
}
</style>
