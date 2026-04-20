<script lang="ts" setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft } from '@element-plus/icons-vue'
import { getMonitorTree, getSnapUrl } from '@/api/analyze'
import PlayerItem from './PlayerItem/index.vue'
import One from '~icons/home/one'
import Four from '~icons/home/four'
import Nine from '~icons/home/nine'
import { getPageFromArray } from '@/utils/array'
import ImageEdit from './ImageEdit/index.vue'

const router = useRouter()
const monitorTreeData = ref<any[]>([])
const page = ref(1)
const pageSize = ref<1 | 4 | 9>(4)
const monitorTree = ref()
const checkedNodes = computed(() => {
  if (!monitorTree.value) return []
  return monitorTree.value?.getCheckedNodes(true)
})
const renderNodes = computed(() => {
  switch (pageSize.value) {
    case 1:
      if (checkedNodes.value?.length < 1) {
        return checkedNodes.value?.concat(new Array(1 - checkedNodes.value?.length).fill(null))
      } else {
        return getPageFromArray(checkedNodes.value, pageSize.value, page.value)
      }
    case 4:
      if (checkedNodes.value?.length < 4) {
        return checkedNodes?.value.concat(new Array(4 - checkedNodes.value?.length).fill(null))
      } else {
        return getPageFromArray(checkedNodes.value, pageSize.value, page.value)
      }
    case 9:
      if (checkedNodes.value.length < 9) {
        return checkedNodes.value?.concat(new Array(9 - checkedNodes.value.length).fill(null))
      } else {
        return getPageFromArray(checkedNodes.value, pageSize.value, page.value)
      }
  }
})
const showImage = ref(false)
const imageUrl = ref('')
const currentNode = ref<any>()

async function getTreeData() {
  try {
    const res = await getMonitorTree()
    console.log('res =', res)
    monitorTreeData.value = res
  } catch (error) {
    console.log('err =', error)
  }
}

function fullScreen(key: string) {
  pageSize.value = 1
  page.value = checkedNodes.value.findIndex((item: any) => item.key === key) + 1
}

async function snapVedio({ monitorId, nodeProps }: { monitorId: number; nodeProps: any }) {
  try {
    const payload = await getSnapUrl(monitorId)
    imageUrl.value = payload as unknown as string
    showImage.value = true
    currentNode.value = nodeProps
  } catch (error) {
    console.log('error =', error)
  }
}

function closeImage() {
  showImage.value = false
}

onMounted(() => {
  getTreeData()
})
</script>

<template>
  <div class="monitor">
    <div class="left-part">
      <div class="logo-wrapper">
        <img src="@/assets/images/common/monitor-logo.png" height="58" />
      </div>
      <el-button
        size="small"
        class="return-button"
        :icon="ArrowLeft"
        color="#121212"
        @click="router.push('/home')">
        返回
      </el-button>
      <div class="monitor-list">
        <div class="monitor-title">监控配置</div>
        <div class="scroll-wrapper">
          <el-scrollbar>
            <el-tree
              ref="monitorTree"
              :data="monitorTreeData"
              :props="{
                label: 'name',
              }"
              node-key="id"
              show-checkbox
              highlight-current 
              :default-checked-keys="['18', '17', '16', '14', '12', '11', '7']"
              />
          </el-scrollbar>
        </div>
      </div>
    </div>
    <div class="right-part">
      <div v-if="!showImage" class="vedio-wrapper">
        <PlayerItem
          class="player-item"
          :class="{
            'player-item-nine': pageSize === 9,
            'player-item-four': pageSize === 4,
            'player-item-one': pageSize === 1,
          }"
          v-for="(node, index) in renderNodes"
          :key="node?.key ?? index"
          :nodeProps="node"
          :showFullScreen="pageSize !== 1"
          @full-screen="fullScreen"
          @snap="snapVedio" />
      </div>
      <ImageEdit v-else class="image-wrapper" 
      :showImage="showImage"
      :imageUrl="imageUrl"
      :nodeProps="currentNode" @close="closeImage" />
      <div class="right-bottom">
        <el-pagination
          class="pagination"
          prev-text="上一页"
          next-text="下一页"
          layout="prev, pager, next"
          :total="checkedNodes.length"
          v-model:page-size="pageSize"
          v-model:current-page="page" />
        <div class="icon-wrapper">
          <el-icon
            class="cursor-pointer mr-12px"
            size="16"
            :color="pageSize === 1 ? '#fff' : '#777'"
            @click="pageSize = 1">
            <One />
          </el-icon>
          <el-icon
            class="cursor-pointer mr-12px"
            size="16"
            :color="pageSize === 4 ? '#fff' : '#777'"
            @click="pageSize = 4">
            <Four />
          </el-icon>
          <el-icon
            class="cursor-pointer"
            size="16"
            :color="pageSize === 9 ? '#fff' : '#777'"
            @click="pageSize = 9">
            <Nine />
          </el-icon>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="less" scoped>
.monitor {
  box-sizing: border-box;
  width: 100vw;
  height: 100vh;
  padding: 4px 20px 12px 24px;
  background-image: url('@/assets/images/common/monitor-bg.png');
  background-repeat: no-repeat;
  background-size: 100% 100%;
  display: flex;

  .left-part {
    width: 350px;
    margin-right: 12px;
    .return-button {
      width: 90px;
      margin-top: 12px;
      border-radius: 8px;
    }
    .monitor-list {
      box-sizing: border-box;
      margin-top: 12px;
      background-color: rgba(12, 12, 12, 0.5);
      padding: 16px 8px;
      border-radius: 8px;
      .monitor-title {
        height: 18px;
        line-height: 18px;
        font-size: 14px;
        font-weight: 700;
        color: #fff;
        margin-bottom: 12px;
        margin-left: 12px;
      }
      .scroll-wrapper {
        height: calc(100vh - 184px);
      }
    }
  }

  .right-part {
    flex: 1;
    padding: 4px;
    position: relative;

    background-color: rgba(48, 48, 48, 0.5);

    .vedio-wrapper {
      display: flex;
      flex-wrap: wrap;

      .player-item-nine {
        width: calc((100% - 108px) / 3);
        height: calc((100vh - 170px) / 3);
        margin-right: 4px;
        margin-bottom: 4px;
      }
      .player-item-four {
        width: calc((100% - 72px) / 2);
        height: calc((100vh - 134px) / 2);
        margin-right: 4px;
        margin-bottom: 4px;
      }
      .player-item-one {
        width: calc((100% - 36px));
        height: calc((100vh - 98px));
      }
    }

    .image-wrapper {
      width: calc((100% - 36px));
      height: calc((100vh - 98px));
    }

    .right-bottom {
      height: 40px;
      position: absolute;
      bottom: 0;
      width: 100%;

      .pagination {
        position: absolute;
        top: 0;
        left: 50%;
        transform: translateX(-50%);
      }

      .icon-wrapper {
        position: absolute;
        top: 12px;
        right: 12px;
      }
    }
  }
}
</style>
