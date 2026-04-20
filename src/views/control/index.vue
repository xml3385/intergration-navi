<script lang="ts" setup>
import { Back } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'

const router = useRouter()
function back() {
  router.push('/home')
}
</script>

<template>
  <div class="control">
    <div class="logo">
      <img src="@/assets/images/logos/home-logo.png" height="40" />
      <span class="title">设备中心</span>
      <el-button
        :icon="Back"
        round
        size="small"
        style="margin-left: 15px"
        color="#161618"
        @click="back">
        返回
      </el-button>
    </div>

    <div class="content-wrapper">
      <div class="right-part">
        <router-view></router-view>
      </div>
    </div>
  </div>
</template>

<style lang="less" scoped>
@title-height: 64px;

.control {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  position: relative;
  background-color: #22222a;

  .logo {
    height: @title-height;
    padding: 12px 24px 0 24px;
    display: flex;
    align-items: center;

    img {
      margin-right: 12px;
    }

    .title {
      color: #fff;
      font-size: 18px;
      font-weight: 500;
    }
  }

  .content-wrapper {
    box-sizing: border-box;
    height: calc(100vh - @title-height);
    padding: 0 24px 8px 24px;
    display: flex;

    .left-part {
      box-sizing: border-box;
      position: relative;
      width: 270px;
      padding-left: 12px;
      padding-right: 8px;
      margin: 24px 24px 0 0;
      border-radius: 16px;
      background-color: #28282a;
      box-shadow:
        -6px -6px 6px 3px rgba(35, 35, 35, 0.6),
        4px 4px 4px 4px rgba(0, 0, 0, 0.5);

      .left-menu {
        margin-top: 24px;
        border-top: 0.4px solid #444;
        border-right: none;

        :deep(.el-menu-item) {
          border-bottom: 0.4px solid #444;
        }
      }
    }

    .right-part {
      flex: 1;
      margin: 24px 0 0 0;
      border-radius: 16px;
      overflow: hidden;
      background-color: #28282a;
      box-shadow:
        -6px -6px 6px 3px rgba(35, 35, 35, 0.6),
        4px 4px 4px 4px rgba(0, 0, 0, 0.5);
    }
  }
}
</style>
