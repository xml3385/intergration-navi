<script lang="ts" setup>
import { ref, h } from 'vue'
import { useRouter } from 'vue-router'
import Home from '~icons/home/home'
import Tabbar from '@/views/enterprise/Tabbar/index.vue'

const src1 = `http://10.200.121.201:8080/login?access_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1cGRhdGVkX2F0IjoiMjAyNS0wNi0xN1QwMjoxMzoyOS43ODNaIiwiYWRkcmVzcyI6eyJjb3VudHJ5IjpudWxsLCJwb3N0YWxfY29kZSI6bnVsbCwicmVnaW9uIjpudWxsLCJmb3JtYXR0ZWQiOm51bGx9LCJwaG9uZV9udW1iZXJfdmVyaWZpZWQiOnRydWUsInBob25lX251bWJlciI6IjEzODExNDEwMzAyIiwibG9jYWxlIjpudWxsLCJ6b25laW5mbyI6bnVsbCwiYmlydGhkYXRlIjpudWxsLCJnZW5kZXIiOiJVIiwiZW1haWxfdmVyaWZpZWQiOmZhbHNlLCJlbWFpbCI6bnVsbCwid2Vic2l0ZSI6bnVsbCwicGljdHVyZSI6Ii8vc3RhdGljcy5nLmdrcHQuY29tL3N0YXRpY3MvYXV0aGluZy1jb25zb2xlL2RlZmF1bHQtdXNlci1hdmF0YXIucG5nIiwicHJvZmlsZSI6bnVsbCwicHJlZmVycmVkX3VzZXJuYW1lIjpudWxsLCJuaWNrbmFtZSI6IuaUr-S6iOWTsiIsIm1pZGRsZV9uYW1lIjpudWxsLCJmYW1pbHlfbmFtZSI6bnVsbCwiZ2l2ZW5fbmFtZSI6bnVsbCwibmFtZSI6IuaUr-S6iOWTsiIsInN1YiI6IjY3Y2U0MGM4MDBjNDllNWVhNDZiN2FjOSIsImV4dGVybmFsX2lkIjpudWxsLCJ1bmlvbmlkIjpudWxsLCJ1c2VybmFtZSI6IjEzODExNDEwMzAyIiwiZGF0YSI6eyJ0eXBlIjoidXNlciIsInVzZXJQb29sSWQiOiI2MzZjZWNkNzZjMmVkZTI1YjFmZGMwYTkiLCJhcHBJZCI6IjYzNmRmYTczOGVhOTMyYWFjNDUyZGZiNCIsImlkIjoiNjdjZTQwYzgwMGM0OWU1ZWE0NmI3YWM5IiwidXNlcklkIjoiNjdjZTQwYzgwMGM0OWU1ZWE0NmI3YWM5IiwiX2lkIjoiNjdjZTQwYzgwMGM0OWU1ZWE0NmI3YWM5IiwicGhvbmUiOiIxMzgxMTQxMDMwMiIsImVtYWlsIjpudWxsLCJ1c2VybmFtZSI6IjEzODExNDEwMzAyIiwidW5pb25pZCI6bnVsbCwib3BlbmlkIjpudWxsLCJjbGllbnRJZCI6IjYzNmNlY2Q3NmMyZWRlMjViMWZkYzBhOSJ9LCJ1c2VycG9vbF9pZCI6IjYzNmNlY2Q3NmMyZWRlMjViMWZkYzBhOSIsImF1ZCI6IjYzNmRmYTczOGVhOTMyYWFjNDUyZGZiNCIsImV4cCI6MTc1MTM3MTk4OCwiaWF0IjoxNzUwMTYyMzg4LCJpc3MiOiJodHRwOi8vd3AuZy5na3B0LmNvbS9vaWRjIn0.B5VeYlKKZsnewPsiF-KAGRQHTUqqQ8L4Zi2ENKXXXcA`
const src2 = `http://10.200.121.201:8080/statistic/21?access_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1cGRhdGVkX2F0IjoiMjAyNS0wNi0xN1QwMjoxMzoyOS43ODNaIiwiYWRkcmVzcyI6eyJjb3VudHJ5IjpudWxsLCJwb3N0YWxfY29kZSI6bnVsbCwicmVnaW9uIjpudWxsLCJmb3JtYXR0ZWQiOm51bGx9LCJwaG9uZV9udW1iZXJfdmVyaWZpZWQiOnRydWUsInBob25lX251bWJlciI6IjEzODExNDEwMzAyIiwibG9jYWxlIjpudWxsLCJ6b25laW5mbyI6bnVsbCwiYmlydGhkYXRlIjpudWxsLCJnZW5kZXIiOiJVIiwiZW1haWxfdmVyaWZpZWQiOmZhbHNlLCJlbWFpbCI6bnVsbCwid2Vic2l0ZSI6bnVsbCwicGljdHVyZSI6Ii8vc3RhdGljcy5nLmdrcHQuY29tL3N0YXRpY3MvYXV0aGluZy1jb25zb2xlL2RlZmF1bHQtdXNlci1hdmF0YXIucG5nIiwicHJvZmlsZSI6bnVsbCwicHJlZmVycmVkX3VzZXJuYW1lIjpudWxsLCJuaWNrbmFtZSI6IuaUr-S6iOWTsiIsIm1pZGRsZV9uYW1lIjpudWxsLCJmYW1pbHlfbmFtZSI6bnVsbCwiZ2l2ZW5fbmFtZSI6bnVsbCwibmFtZSI6IuaUr-S6iOWTsiIsInN1YiI6IjY3Y2U0MGM4MDBjNDllNWVhNDZiN2FjOSIsImV4dGVybmFsX2lkIjpudWxsLCJ1bmlvbmlkIjpudWxsLCJ1c2VybmFtZSI6IjEzODExNDEwMzAyIiwiZGF0YSI6eyJ0eXBlIjoidXNlciIsInVzZXJQb29sSWQiOiI2MzZjZWNkNzZjMmVkZTI1YjFmZGMwYTkiLCJhcHBJZCI6IjYzNmRmYTczOGVhOTMyYWFjNDUyZGZiNCIsImlkIjoiNjdjZTQwYzgwMGM0OWU1ZWE0NmI3YWM5IiwidXNlcklkIjoiNjdjZTQwYzgwMGM0OWU1ZWE0NmI3YWM5IiwiX2lkIjoiNjdjZTQwYzgwMGM0OWU1ZWE0NmI3YWM5IiwicGhvbmUiOiIxMzgxMTQxMDMwMiIsImVtYWlsIjpudWxsLCJ1c2VybmFtZSI6IjEzODExNDEwMzAyIiwidW5pb25pZCI6bnVsbCwib3BlbmlkIjpudWxsLCJjbGllbnRJZCI6IjYzNmNlY2Q3NmMyZWRlMjViMWZkYzBhOSJ9LCJ1c2VycG9vbF9pZCI6IjYzNmNlY2Q3NmMyZWRlMjViMWZkYzBhOSIsImF1ZCI6IjYzNmRmYTczOGVhOTMyYWFjNDUyZGZiNCIsImV4cCI6MTc1MTM3MTk4OCwiaWF0IjoxNzUwMTYyMzg4LCJpc3MiOiJodHRwOi8vd3AuZy5na3B0LmNvbS9vaWRjIn0.B5VeYlKKZsnewPsiF-KAGRQHTUqqQ8L4Zi2ENKXXXcA`
const src3 = `http://10.200.121.201:8080/system-kuang?access_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1cGRhdGVkX2F0IjoiMjAyNS0wNi0xN1QwMjoxMzoyOS43ODNaIiwiYWRkcmVzcyI6eyJjb3VudHJ5IjpudWxsLCJwb3N0YWxfY29kZSI6bnVsbCwicmVnaW9uIjpudWxsLCJmb3JtYXR0ZWQiOm51bGx9LCJwaG9uZV9udW1iZXJfdmVyaWZpZWQiOnRydWUsInBob25lX251bWJlciI6IjEzODExNDEwMzAyIiwibG9jYWxlIjpudWxsLCJ6b25laW5mbyI6bnVsbCwiYmlydGhkYXRlIjpudWxsLCJnZW5kZXIiOiJVIiwiZW1haWxfdmVyaWZpZWQiOmZhbHNlLCJlbWFpbCI6bnVsbCwid2Vic2l0ZSI6bnVsbCwicGljdHVyZSI6Ii8vc3RhdGljcy5nLmdrcHQuY29tL3N0YXRpY3MvYXV0aGluZy1jb25zb2xlL2RlZmF1bHQtdXNlci1hdmF0YXIucG5nIiwicHJvZmlsZSI6bnVsbCwicHJlZmVycmVkX3VzZXJuYW1lIjpudWxsLCJuaWNrbmFtZSI6IuaUr-S6iOWTsiIsIm1pZGRsZV9uYW1lIjpudWxsLCJmYW1pbHlfbmFtZSI6bnVsbCwiZ2l2ZW5fbmFtZSI6bnVsbCwibmFtZSI6IuaUr-S6iOWTsiIsInN1YiI6IjY3Y2U0MGM4MDBjNDllNWVhNDZiN2FjOSIsImV4dGVybmFsX2lkIjpudWxsLCJ1bmlvbmlkIjpudWxsLCJ1c2VybmFtZSI6IjEzODExNDEwMzAyIiwiZGF0YSI6eyJ0eXBlIjoidXNlciIsInVzZXJQb29sSWQiOiI2MzZjZWNkNzZjMmVkZTI1YjFmZGMwYTkiLCJhcHBJZCI6IjYzNmRmYTczOGVhOTMyYWFjNDUyZGZiNCIsImlkIjoiNjdjZTQwYzgwMGM0OWU1ZWE0NmI3YWM5IiwidXNlcklkIjoiNjdjZTQwYzgwMGM0OWU1ZWE0NmI3YWM5IiwiX2lkIjoiNjdjZTQwYzgwMGM0OWU1ZWE0NmI3YWM5IiwicGhvbmUiOiIxMzgxMTQxMDMwMiIsImVtYWlsIjpudWxsLCJ1c2VybmFtZSI6IjEzODExNDEwMzAyIiwidW5pb25pZCI6bnVsbCwib3BlbmlkIjpudWxsLCJjbGllbnRJZCI6IjYzNmNlY2Q3NmMyZWRlMjViMWZkYzBhOSJ9LCJ1c2VycG9vbF9pZCI6IjYzNmNlY2Q3NmMyZWRlMjViMWZkYzBhOSIsImF1ZCI6IjYzNmRmYTczOGVhOTMyYWFjNDUyZGZiNCIsImV4cCI6MTc1MTM3MTk4OCwiaWF0IjoxNzUwMTYyMzg4LCJpc3MiOiJodHRwOi8vd3AuZy5na3B0LmNvbS9vaWRjIn0.B5VeYlKKZsnewPsiF-KAGRQHTUqqQ8L4Zi2ENKXXXcA`

const router = useRouter()
const isLoading = ref(true)
const src = ref(src1)

function back() {
  router.push('/home')
}

function handleIframeLoad() {
  isLoading.value = false
}

const mainMenuItems = [
  {
    component: h('span', {}, '实时监测'),
    onClick: () => {
      src.value = src1
    },
  },
  {
    component: h('span', {}, '数据分析'),
    onClick: () => {
      src.value = src2
    },
  },
  {
    component: h('span', {}, '系统设置'),
    onClick: () => {
      src.value = src3
    },
  },
]
</script>

<template>
  <div class="iframe-wrapper">
    <iframe
      ref="shearerIframe"
      id="shearer-iframe"
      :src="src"
      width="100%"
      frameborder="0"
      @load="handleIframeLoad"
      height="100%"></iframe>

    <!-- 添加加载动画 -->
    <div v-if="isLoading" class="loading-wrapper">
      <el-loading-component></el-loading-component>
    </div>

    <el-button @click="back" class="back-button" circle type="primary">
      <el-icon :size="16" :color="'#fff'"><Home /></el-icon>
    </el-button>

    <Tabbar
      :width="480"
      size="large"
      type="rect"
      :menuItems="mainMenuItems"
      :activeIndex="0" />
  </div>
</template>

<style lang="less" scoped>
.iframe-wrapper {
  height: 100%;
  position: relative;
  background: #28282a;
}

.back-button {
  position: absolute;
  top: 60px;
  left: 10px;
  z-index: 10;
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

.main-bar {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  bottom: 24px;
}
</style>
