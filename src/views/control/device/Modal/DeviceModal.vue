<script lang="ts" setup>
import { reactive, ref, watchEffect } from 'vue'
import { useTransfer } from '../hooks/useTransfer'
import TableTransfer from './TableTransfer.vue'
import MeasurePointTable from './MeasurePointTable.vue'
import { useSubDeviceData } from '@/store/useSubDeviceData'
import { algoTableColumns, datasetColumns, deviceColunms } from '../device.data'

const showControllerDialog = ref(false)
const step = ref(0)
const formEl = ref()
const formValue = reactive({
  deviceType: '数采',
  linkType: 'TCP',
  deviceName: undefined,
  deviceScene: undefined,
  deviceDesc: undefined,
  dataType: undefined,
  protocol: undefined,
  delayTime: undefined,
  period: undefined,
  url: undefined,
  port: undefined,
})
const rules = reactive({
  deviceType: [{ required: true, message: '请选择设备类型', trigger: 'change' }],
  linkType: [{ required: true, message: '请选择设备类型', trigger: 'change' }],
  deviceName: [{ required: true, message: '请输入设备名称', trigger: 'blur' }],
  deviceDesc: [{ required: true, message: '请输入设备描述', trigger: 'blur' }],
  deviceScene: [{ required: true, message: '请选择设备场景', trigger: 'change' }],
  dataType: [{ required: true, message: '请选择设备场景', trigger: 'change' }],
  protocol: [{ required: true, message: '请选择设备场景', trigger: 'change' }],
  delayTime: [{ required: true, message: '请输入超时时间', trigger: 'blur' }],
  period: [{ required: true, message: '请输入采集周期', trigger: 'blur' }],
  url: [{ required: true, message: '请输入设备IP', trigger: 'blur' }],
  port: [{ required: true, message: '请输入设备端口', trigger: 'blur' }],
})

const serviceFormEl = ref()
const serviceFormValue = reactive({
  linkType: 'TCP',
  serviceName: undefined,
  serviceDesc: undefined,
  protocol: undefined,
  delayTime: undefined,
  period: undefined,
  url: undefined,
  port: undefined,
})
const serviceRules = reactive({
  linkType: [{ required: true, message: '请选择设备类型', trigger: 'change' }],
  serviceName: [{ required: true, message: '请输入服务名称', trigger: 'blur' }],
  serviceDesc: [{ required: true, message: '请输入服务描述', trigger: 'blur' }],
  protocol: [{ required: true, message: '请选择设备场景', trigger: 'change' }],
  delayTime: [{ required: true, message: '请输入超时时间', trigger: 'blur' }],
  period: [{ required: true, message: '请输入采样周期', trigger: 'blur' }],
  url: [{ required: true, message: '请输入IP', trigger: 'blur' }],
  port: [{ required: true, message: '请输入端口', trigger: 'blur' }],
})
const { transferData, datasetData } = useTransfer()
const subDeviceDataStore = useSubDeviceData()
const controllerId = ref()

function showDialog(id: number) {
  showControllerDialog.value = true
  controllerId.value = id
}

function submit() {
  formEl.value.validate(async (valid: boolean) => {
    if (valid) {
      subDeviceDataStore.addDevice({ ...formValue, controllerId: controllerId.value })
      showControllerDialog.value = false
      formEl.value.resetFields()
      step.value = 0
    }
  })
}

async function nextClick() {
  if (step.value === 0) {
    await formEl.value.validate()
  }

  if (formValue.protocol === 'EIP') {
    if (step.value <= 1) {
      step.value = step.value + 1
      return
    } else {
      submit()
    }
  } else {
    if (step.value <= 2) {
      step.value = step.value + 1
      return
    } else {
      submit()
    }
  }
}

function onCancel() {
  showControllerDialog.value = false
  formEl.value.resetFields()
  step.value = 0
}

watchEffect(() => {
  if (showControllerDialog) {
    step.value = 0
  }
})

defineExpose({ showDialog })
</script>

<template>
  <el-dialog
    :show-close="false"
    top="10vh"
    class="controller-modal"
    v-model="showControllerDialog"
    title="新建控制器">
    <el-form
      v-show="step === 0"
      :rules="rules"
      ref="formEl"
      label-position="left"
      label-width="110px"
      :model="formValue">
      <div class="basic-info">设备信息</div>
      <el-form-item prop="deviceType" label="设备类型">
        <el-radio-group v-model="formValue.deviceType" aria-label="size control">
          <el-radio value="数采">数采</el-radio>
          <el-radio value="音频">音频</el-radio>
          <el-radio value="视频">视频</el-radio>
          <el-radio value="图像">图像</el-radio>
          <el-radio value="点云">点云</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item prop="deviceName" label="设备名称">
        <el-input
          placeholder="请输入设备名称"
          class="input"
          v-model="formValue.deviceName"></el-input>
      </el-form-item>

      <el-form-item prop="deviceDesc" label="设备描述">
        <el-input
          placeholder="请输入设备描述"
          class="input"
          v-model="formValue.deviceDesc"></el-input>
      </el-form-item>

      <el-form-item prop="deviceScene" label="设备场景">
        <el-select v-model="formValue.deviceScene" placeholder="请输入设备场景">
          <el-option :key="0" value="综采">综采</el-option>
          <el-option :key="1" value="掘进">掘进</el-option>
          <el-option :key="2" value="主运">主运</el-option>
        </el-select>
      </el-form-item>

      <el-form-item prop="dataType" label="数据类型">
        <el-select v-model="formValue.dataType" placeholder="请输入数据类型">
          <el-option :key="0" value="实时数据">实时数据</el-option>
          <el-option :key="1" value="可见光">可见光</el-option>
          <el-option :key="2" value="红外">红外</el-option>
          <el-option :key="3" value="三维">三维</el-option>
        </el-select>
      </el-form-item>
      <div class="basic-info self-bt-1">链路信息</div>

      <el-form-item prop="linkType" label="连接方式">
        <el-radio-group v-model="formValue.linkType" aria-label="size control">
          <el-radio value="TCP">TCP</el-radio>
          <el-radio value="Mqtt">Mqtt</el-radio>
          <el-radio value="OPCUA">OPCUA</el-radio>
          <el-radio value="HTTP">HTTP</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item prop="protocol" label="协议名称">
        <el-select v-model="formValue.protocol" placeholder="请选择协议名称">
          <el-option :key="0" value="EIP">EIP</el-option>
          <el-option :key="1" value="OPCUA">OPCUA</el-option>
          <el-option :key="2" value="Modbus">Modbus</el-option>
          <el-option :key="3" value="RTSP">RTSP</el-option>
        </el-select>
      </el-form-item>

      <el-form-item prop="delayTime" label="超时时间">
        <el-input
          placeholder="请输入超时时间"
          class="input"
          v-model="formValue.delayTime"></el-input>
      </el-form-item>

      <el-form-item prop="period" label="采样周期">
        <el-input placeholder="请输入采样周期" class="input" v-model="formValue.period"></el-input>
      </el-form-item>

      <el-form-item prop="url" label="IP/域名/URL">
        <el-input placeholder="请输入IP/域名/URL" class="input" v-model="formValue.url"></el-input>
      </el-form-item>

      <el-form-item prop="port" label="端口">
        <el-input placeholder="请输入端口" class="input" v-model="formValue.port"></el-input>
      </el-form-item>
    </el-form>

    <div v-if="formValue.protocol === 'EIP' && step === 1">
      <TableTransfer :dataSource="transferData" :tableColumns="algoTableColumns" />
    </div>
    <div v-if="formValue.protocol !== 'EIP' && step === 1">
      <MeasurePointTable />
    </div>

    <div v-if="formValue.protocol === 'EIP' && step === 2">
      <TableTransfer :dataSource="datasetData" :tableColumns="datasetColumns" />
    </div>

    <el-form
      v-if="formValue.protocol !== 'EIP' && step === 2"
      :rules="serviceRules"
      ref="serviceFormEl"
      label-position="left"
      label-width="110px"
      :model="serviceFormValue">
      <div class="basic-info">服务信息</div>
      <el-form-item prop="serviceName" label="服务名称">
        <el-input
          placeholder="请输入服务名称"
          class="input"
          v-model="serviceFormValue.serviceName"></el-input>
      </el-form-item>

      <el-form-item prop="serviceDesc" label="服务描述">
        <el-input
          placeholder="请输入服务描述"
          class="input"
          v-model="serviceFormValue.serviceDesc"></el-input>
      </el-form-item>
      <div class="basic-info self-bt-1">服务配置</div>

      <el-form-item prop="linkType" label="连接方式">
        <el-radio-group v-model="serviceFormValue.linkType" aria-label="size control">
          <el-radio value="TCP">TCP</el-radio>
          <el-radio value="Mqtt">Mqtt</el-radio>
          <el-radio value="OPCUA">OPCUA</el-radio>
          <el-radio value="HTTP">HTTP</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item prop="protocol" label="协议名称">
        <el-select v-model="serviceFormValue.protocol" placeholder="请选择协议名称">
          <el-option :key="0" value="EIP">EIP</el-option>
          <el-option :key="1" value="OPCUA">OPCUA</el-option>
          <el-option :key="2" value="Modbus">Modbus</el-option>
          <el-option :key="3" value="RTSP">RTSP</el-option>
        </el-select>
      </el-form-item>

      <el-form-item prop="delayTime" label="超时时间">
        <el-input
          placeholder="请输入超时时间"
          class="input"
          v-model="serviceFormValue.delayTime"></el-input>
      </el-form-item>

      <el-form-item prop="period" label="采样周期">
        <el-input
          placeholder="请输入采样周期"
          class="input"
          v-model="serviceFormValue.period"></el-input>
      </el-form-item>

      <el-form-item prop="url" label="IP/域名/URL">
        <el-input
          placeholder="请输入IP/域名/URL"
          class="input"
          v-model="serviceFormValue.url"></el-input>
      </el-form-item>

      <el-form-item prop="port" label="端口">
        <el-input placeholder="请输入端口" class="input" v-model="serviceFormValue.port"></el-input>
      </el-form-item>
    </el-form>

    <div v-if="formValue.protocol !== 'EIP' && step === 3">
      <TableTransfer
        :dataSource="subDeviceDataStore.getSubDeviceData(controllerId)"
        :tableColumns="deviceColunms" />
    </div>

    <template #footer>
      <div class="dialog-footer">
        <el-button class="footer-button" @click="onCancel">取消</el-button>
        <el-button class="footer-button" type="primary" @click="nextClick">
          {{ (formValue.protocol === 'EIP' && step === 2) || step === 3 ? '完成' : '下一步' }}
        </el-button>
      </div>
    </template>

    <template #header>
      <div class="dialog-header">
        <div class="title">新建设备</div>
        <el-steps class="steps" align-center :active="step" finish-status="success" :space="200">
          <el-step title="基本信息" />
          <el-step :title="formValue.protocol === 'EIP' ? '算法绑定' : '测点绑定'" />
          <el-step :title="formValue.protocol === 'EIP' ? '数据集绑定' : '服务配置'" />
          <el-step title="完成" />
        </el-steps>
        <div>&nbsp;</div>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="less" scoped>
.basic-info {
  font-size: 12px;
  color: #c0c0c0;
}

.self-bt-1 {
  padding-top: 8px;
  padding-bottom: 12px;
  border-top: 1px solid #555;
}

.dialog-header {
  height: 48px;
  display: flex;
  justify-content: space-between;
  .title {
    line-height: 48px;
    font-size: 18px;
    font-weight: 700;
  }
  .steps {
    width: 450px;
    transform: scale(0.8);
  }
}

.footer-button {
  width: 100px;
}
</style>

<style lang="less">
.controller-modal {
  .el-dialog__header {
    border-bottom: 1px solid #555;
    margin-bottom: 12px;
  }
}
</style>
