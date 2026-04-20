import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useChartStatus = defineStore(
  'chartStatus',
  () => {
    const echartsList = ref<
      {
        chartName: string
        x: number
        y: number
        rx: number
        useRightPosition?: boolean
      }[]
    >([
      {
        chartName: 'product-data',
        x: 1,
        y: 11,
        rx: 85.32877594232559,
        useRightPosition: false,
      },
      {
        chartName: 'cost-data',
        x: 1,
        y: 52,
        rx: 64.46602047030194,
        useRightPosition: false,
      },
      {
        chartName: 'coal-analysis',
        x: 1,
        y: 73,
        rx: 67.378641743228,
        useRightPosition: false,
      },
      {
        chartName: 'base-msg',
        useRightPosition: true,
        x: 100,
        rx: 1,
        y: 11,
      },
      {
        chartName: 'risk-sum',
        x: 85,
        y: 54,
        useRightPosition: true,
        rx: 1,
      },
      // {
      //   chartName: 'device-data',
      //   x: 85.21240234375,
      //   y: 17.795207986298927,
      //   rx: 3.06884765625,
      //   useRightPosition: true,
      // },
      //  {
      //   chartName: 'risk-data',
      //   x: 85.39835929870605,
      //   y: 68,
      //   rx: 1,
      //   useRightPosition: true,
      // },
      // {
      //   chartName: 'risk-type',
      //   x: 85.57657957077026,
      //   y: 35,
      //   rx: 19.5,
      //   useRightPosition: true
      // },
      // {
      //   chartName:'check-menu',
      //   x:60,
      //   y:35,
      //   rx:1,
      //   useRightPosition:true
      // },
      {
        chartName: 'people-area',
        x: 60,
        y: 32,
        rx: 1,
        useRightPosition: true,
      },
      // {
      //   chartName:'coal-sum',
      //   x:60,
      //   y:60,
      //   rx:1,
      //   useRightPosition:false
      // }
    ])

    const isEditMode = ref(false)

    const layoutConfig = ref({
      left_16_9: [
        { i: 'ProductData', w: 1, h: 2, x: 0, y: 0 },
        { i: 'CoalAnalysis', w: 1, h: 1, x: 0, y: 2 },
      ],
      left_32_9: [
        { i: 'ProductData', w: 1, h: 2, x: 0, y: 0 },
        { i: 'CoalAnalysis', w: 1, h: 1, x: 1, y: 0 },
        { i: 'PeopleInfo', w: 1, h: 1, x: 1, y: 1 },
      ],
      right_16_9: [
        { i: 'PeopleInfo', w: 1, h: 1, x: 0, y: 0 },
        { i: 'PeopleArea', w: 1, h: 1, x: 0, y: 1 },
        { i: 'RiskSum', w: 1, h: 1, x: 0, y: 2 },
      ],
      right_32_9: [
        { i: 'PeopleArea', w: 1, h: 1, x: 0, y: 0 },
        { i: 'RiskSum', w: 1, h: 1, x: 1, y: 0 },
        { i: 'CoalStorage', w: 2, h: 1, x: 0, y: 1 },
      ],
    })

    function toggleEditMode() {
      isEditMode.value = !isEditMode.value
    }

    function addEchartsList(value: any) {
      if (echartsList.value.some((item) => item.chartName === value.chartName)) {
        return
      }
      echartsList.value.push(value)
    }

    function deleteEchartsList(value: any) {
      echartsList.value.splice(
        echartsList.value.findIndex((item) => item.chartName === value),
        1,
      )
    }

    return {
      echartsList,
      addEchartsList,
      deleteEchartsList,
      isEditMode,
      layoutConfig,
      toggleEditMode,
    }
  },
  {
    persist: {
      pick: ['layoutConfig'],
    },
  },
)

export const useShowLeftPart = defineStore('showLeftPart', () => {
  const showLeftPart = ref(false)
  const showAllChart = ref(true)
  const showChatBox = ref(false)
  const showPanel = ref(false)
  const showNavigator = ref(false)
  const showMineAssistant = ref(false)
  const showDataAssistant = ref(false)

  function setLeftPart(value: boolean) {
    showLeftPart.value = value
  }

  function toggleShowAllChart() {
    showAllChart.value = !showAllChart.value
  }

  function toggleShowChatBox() {
    showChatBox.value = !showChatBox.value
  }

  function toggleShowPanel() {
    showPanel.value = !showPanel.value
  }

  function toggleShowNavigator() {
    showNavigator.value = !showNavigator.value
  }

  function toggleShowMineAssistant() {
    showMineAssistant.value = !showMineAssistant.value
  }

  function toggleShowDataAssistant() {
    showDataAssistant.value = !showDataAssistant.value
  }

  return {
    showLeftPart,
    setLeftPart,
    showAllChart,
    toggleShowAllChart,
    showChatBox,
    toggleShowChatBox,
    showPanel,
    toggleShowPanel,
    showNavigator,
    toggleShowNavigator,
    showMineAssistant,
    toggleShowMineAssistant,
    showDataAssistant,
    toggleShowDataAssistant,
  }
})
