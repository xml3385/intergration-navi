<script lang="ts" setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, FormRules } from 'element-plus'
import { User, Lock } from '@element-plus/icons-vue'
import logoMky from '@/assets/images/logos/logo-mky.png'
import { loginApi } from '@/api/login'

const router = useRouter()
const formEl = ref()
const formValue = reactive({
  username: '',
  password: '',
})
const rules = reactive<FormRules<typeof formValue>>({
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
})
const loading = ref(false)

async function login() {
  await formEl.value?.validate(async (valid: boolean) => {
    if (valid) {
      loading.value = true
      try {
        const res: any = await loginApi({
          username: formValue.username,
          password: formValue.password,
        })
        console.log('登录结果:', res)
        localStorage.setItem('token', res.access_token)
        router.push('/home')

        ElMessage.success({
          message: '登录成功',
          duration: 1000,
        })
      } catch {
        ElMessage.error({
          message: '登录失败',
          duration: 2000,
        })
      } finally {
        loading.value = false
      }
    }
  })
}
</script>

<template>
  <div class="login">
    <div class="left-part">
      <div class="logo-mky mb-373px">
        <img class="mr-12px" :src="logoMky" width="48" height="48" />
        <div class="mky-title">天地煤业有限公司</div>
      </div>
      <div>
        <img src="@/assets/images/logos/home-logo.png" width="200"  />
      </div>
      <div class="mt-55px bottom-title">云控智能体平台</div>
    </div>
    <div class="right-part">
      <div class="w-400px">
        <div class="login-title">登录</div>
        <el-form class="login-form" :model="formValue" ref="formEl" :rules="rules">
          <el-form-item prop="username">
            <el-input
              size="large"
              placeholder="请输入用户名"
              class="input"
              v-model="formValue.username"
              :prefix-icon="User"
              @keydown.enter="login"></el-input>
          </el-form-item>
          <el-form-item prop="password">
            <el-input
              size="large"
              v-model="formValue.password"
              type="password"
              class="input"
              placeholder="请输入密码"
              show-password
              :prefix-icon="Lock"
              @keydown.enter="login"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button
              size="large"
              :loading="loading"
              class="submit-button w-400px mt-18px"
              type="primary"
              @click="login">
              登录
            </el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>
  </div>
</template>

<style lang="less" scoped>
.login {
  width: 100vw;
  height: 100vh;
  padding: 55px 120px;
  box-sizing: border-box;
  display: flex;
  background-color: #293146;

  &::before {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    margin-left: -48%;
    background-image: url('@/assets/images/svg/login-bg.svg');
    background-position: 100%;
    background-repeat: no-repeat;
    background-size: auto 100%;
    content: '';
    z-index: 1;
  }

  .left-part {
    color: #fff;
    flex: 1;
    z-index: 2;
    .logo-mky {
      display: flex;
      .mky-title {
        line-height: 48px;
        font-size: 24px;
        font-weight: 700;
      }
    }
    .bottom-title {
      font-size: 30px;
      font-weight: 700;
    }
  }

  .right-part {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 2;

    .login-title {
      color: rgba(255, 255, 255, 0.65);
      font-size: 30px;
      font-weight: 700;
      margin-bottom: 24px;
    }
  }
}
</style>
