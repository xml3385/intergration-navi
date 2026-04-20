<script setup lang="ts">
import { Close } from '@element-plus/icons-vue'
import { ref } from 'vue'

const visible = ref(false)

const showModal = () => {
  visible.value = true
}

const hideModal = () => {
  visible.value = false
}

defineExpose({
  showModal,
  hideModal,
})
</script>

<template>
  <div class="modal-wrapper" v-if="visible">
    <el-button class="close-btn" type="primary" :icon="Close" @click="hideModal" />
    <div class="modal-content">
      <slot></slot>
    </div>
  </div>
</template>

<style scoped>
.modal-wrapper {
  position: fixed;
  top: 5vh;
  left: 15vw;
  width: 70vw;
  height: 90vh;
  background: rgba(255, 255, 255, 0.1);
}

.modal-content {
  width: 100%;
  height: 100%;
}

.close-btn {
  position: absolute;
  top: 0;
  right: -32px;
  background: rgb(64, 158, 255);
  border: none;
  color: #fff;
  cursor: pointer;
  padding: 0 8px;
}
</style>
