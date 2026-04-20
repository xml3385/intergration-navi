<script lang="ts" setup>
import { useRouter ,useRoute} from 'vue-router'
import Home from '~icons/home/home'
import { ref, onMounted, h ,watchEffect} from 'vue'
import Tabbar from './Tabbar/index.vue'
import { getEditorPreviewUrl } from '@/utils/env'

const router = useRouter()
const route = useRoute()
const isLoading = ref(true)
const showOverlay = ref(true)
const pageConfigs=[
  {
    title:'中央变电所',
    url: getEditorPreviewUrl('cdce0c66-bc7f-42df-80ba-514378f219a1')
  },
  {
    title:'二采区变电所',
    url: getEditorPreviewUrl('26d5e736-54a1-4816-8060-1d33f2424ded')
  },
  {
    title:'三采区变电所',
    url: getEditorPreviewUrl('fa6f9704-3d3a-45ab-9b90-f1ed5a49839d')
  },
  {
    title:'胶带机头硐室',
    url: getEditorPreviewUrl('9d2b97d8-6513-40d5-8681-99b2c232c7ad')
  },
  {
    title:'局部通风机I',
    url: getEditorPreviewUrl('a2c89d4a-7071-4e14-bcd0-0c265b677218')
  },
  {
    title:'局部通风机II',
    url: getEditorPreviewUrl('5308cae3-9f6d-464f-a3b7-3951a2c3964f')
  },
  {
    title:'瓦斯抽放泵站',
    url: getEditorPreviewUrl('3f88168f-816a-4779-b193-21dbf8859b35')
  },
  {
    title:'循环水泵房配电',
    url: getEditorPreviewUrl('24dfb337-1880-46d6-9252-9ae7502ffde8')
  },
  {
    title:'3306供电系统',
    url: getEditorPreviewUrl('224a7b39-aa00-44bb-91eb-afb6941ccd63')
  },
  {
    title:'3211高抽巷',
    url: getEditorPreviewUrl('5162d759-6cc7-4fb8-82a5-c861004dc323')
  },
  {
    title:'3216运顺绕道',
    url: getEditorPreviewUrl('b8921fce-50a1-45b4-96b4-2697f84d34ee')
  },
  {
    title:'3305设备处',
    url: getEditorPreviewUrl('eb48eebe-d259-46d7-b3a9-13b6ecfe128f')
  },
  {
    title:'主斜井变电站',
    url: getEditorPreviewUrl('13ad5ddb-f4fd-4dab-9363-39ec157e0322')
  },
  {
    title:'塔里变电站',
    url: getEditorPreviewUrl('07b5b54d-50e7-483a-b1f8-53140e0001c8')
  },
  {
    title:'上寺头变电站',
    url: getEditorPreviewUrl('016903e5-1fae-4a6b-b6fc-d264f2845cd6')
  },
  {
    title:'天地35kV变电站',
    url: getEditorPreviewUrl('e7c04c2b-f584-4381-b4af-7098b89ce785')
  }
]
const src = ref(pageConfigs[0].url)

watchEffect(() => {
  const index = parseInt(route.params.index as string) || 0
  src.value = index >= 0 && index < pageConfigs.length 
    ? pageConfigs[index].url 
    : pageConfigs[0].url
})

const mainMenuItems = pageConfigs.map((config, index) => ({
  component: h('span', {}, config.title),
  onClick: () => {
    router.push(`/enterprise/biandian/${index}`)
  }
}))

function back() {
  router.push('/home')
}

function handleIframeLoad() {
  isLoading.value = false
}

onMounted(() => {
  setTimeout(() => {
    showOverlay.value = false
  }, 1000)
})
</script>

<template>
  <div class="iframe-wrapper">
    <!-- 添加临时蒙层 -->
    <div v-if="showOverlay" class="temp-overlay"></div>

    <iframe class="iframe" :src="src" @load="handleIframeLoad" style="background: #28282a"></iframe>

    <!-- 添加加载动画 -->
    <div v-if="isLoading" class="loading-wrapper">
      <el-loading-component></el-loading-component>
    </div>

    <el-button @click="back" class="back-button" size="large" circle type="primary">
      <el-icon class="back-icon" :size="20" :color="'#fff'"><Home /></el-icon>
    </el-button>

    <Tabbar :width="1680" size="large" type="rect" :menuItems="mainMenuItems" 
    :activeIndex="Number(route.params.index) || 0" />
  </div>
</template>

<style lang="less" scoped>
.iframe-wrapper {
  height: 100%;
  position: relative;
  background: #28282a;

  .main-bar {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    z-index: 10;
    bottom: 24px;
  }
}

.iframe {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border: none;
  background: #28282a !important;
  color: '#000';
}

.back-button {
  position: absolute;
  top: 60px;
  left: 20px;
  z-index: 10;

  .back-icon {
    font-weight: 700;
  }
}

// 添加加载动画样式
.loading-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #28282a;
  z-index: 5;
}

.temp-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: #28282a;
  z-index: 100;
  animation: fadeOut 0.3s ease 0.7s forwards;
}

@keyframes fadeOut {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
</style>
