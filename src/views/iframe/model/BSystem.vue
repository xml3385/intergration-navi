<script lang="ts" setup>
import { ref } from 'vue'
import ModelWrapper from './ModelWrapper.vue'

const modelWrapper = ref(null)

defineExpose({
  showModal: () => {
    modelWrapper.value?.showModal()
  },
})
</script>

<template>
  <ModelWrapper ref="modelWrapper">
    <iframe
      class="iframe"
      style="width: 100%; height: 100%; border: none"
      src="http://10.10.13.111/VStack/?v=wpb_b" />
  </ModelWrapper>
</template>

<style lang="less" scoped></style>
