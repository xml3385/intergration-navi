<script lang="ts" setup>
import { reactive, ref } from 'vue'
import { useDeviceData } from '@/store/useDeviceData'

const showControllerDialog = ref(false)
const formValue = reactive({
  controllerType: 0,
  framework: 'AMD 64',
  controllerName: undefined,
  controllerIP: undefined,
  controllerPort: undefined,
})
const rules = reactive({
  controllerName: [{ required: true, message: '请输入控制器名称', trigger: 'blur' }],
  controllerIP: [{ required: true, message: '请输入控制器IP', trigger: 'blur' }],
  controllerPort: [{ required: true, message: '请输入控制器端口', trigger: 'blur' }],
})
const formEl = ref()
const deviceTableStore = useDeviceData()

function showDialog() {
  showControllerDialog.value = true
}

function submit() {
  formEl.value.validate(async (valid: boolean) => {
    if (valid) {
      deviceTableStore.addDevice(formValue)
      showControllerDialog.value = false
      formEl.value.resetFields()
    }
  })
}

function onCancel() {
  showControllerDialog.value = false
  formEl.value.resetFields()
}

defineExpose({ showDialog })
</script>

<template>
  <el-dialog class="controller-modal" width="528" v-model="showControllerDialog" title="新建控制器">
    <el-form
      :rules="rules"
      ref="formEl"
      label-position="left"
      label-width="100px"
      :model="formValue">
      <el-form-item prop="controllerType" label="控制器类型">
        <el-radio-group v-model="formValue.controllerType" aria-label="size control">
          <el-radio :value="0">采集</el-radio>
          <el-radio :value="1">视频</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item prop="framework" label="控制器架构">
        <el-radio-group v-model="formValue.framework" aria-label="size control">
          <el-radio value="AMD 64">AMD 64</el-radio>
          <el-radio value="ARM 64">ARM 64</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item prop="controllerName" label="控制器名称">
        <el-input
          placeholder="请输入控制器名称"
          class="input"
          v-model="formValue.controllerName"></el-input>
      </el-form-item>
      <el-form-item prop="controllerIP" label="控制器IP">
        <el-input
          placeholder="请输入控制器IP"
          class="input"
          v-model="formValue.controllerIP"></el-input>
      </el-form-item>
      <el-form-item prop="controllerPort" label="控制器端口">
        <el-input
          placeholder="请输入控制器端口"
          class="input"
          v-model="formValue.controllerPort"></el-input>
      </el-form-item>
    </el-form>

    <template #footer>
      <div class="dialog-footer">
        <el-button class="footer-button" @click="onCancel">取消</el-button>
        <el-button class="footer-button" type="primary" @click="submit">确认</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="less">
.controller-modal {
  .el-dialog__header {
    border-bottom: 1px solid #555;
    margin-bottom: 12px;
  }
}

.footer-button {
  width: 100px;
}
</style>
