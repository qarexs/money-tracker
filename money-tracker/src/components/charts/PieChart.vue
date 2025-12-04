<!-- src/components/charts/PieChart.vue -->
<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'

// 定义 Props：接收外部传来的数据
// data 格式: [{ value: 100, name: '餐饮' }, { value: 200, name: '交通' }]
const props = defineProps<{
  data: { value: number; name: string }[]
}>()

const chartRef = ref<HTMLElement | null>(null) // 对应 DOM 节点
let chartInstance: echarts.ECharts | null = null // ECharts 实例

// 初始化图表配置
const initChart = () => {
  if (!chartRef.value) return
  
  chartInstance = echarts.init(chartRef.value)
  
  // 设置图表的基础样式 (Option)
  const option = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c}元 ({d}%)' // 提示框格式：餐饮: 100元 (20%)
    },
    legend: {
      orient: 'vertical',
      left: 'left'
    },
    series: [
      {
        name: '消费构成',
        type: 'pie',
        radius: ['40%', '70%'], // 甜甜圈形状 (内圆半径，外圆半径)
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: false,
          position: 'center'
        },
        emphasis: { // 鼠标悬浮时的特效
          label: {
            show: true,
            fontSize: 20,
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: false
        },
        data: props.data // 初始数据
      }
    ]
  }
  
  chartInstance.setOption(option)
}

// 监听数据变化：当父组件的数据变了，自动刷新图表
watch(() => props.data, (newData) => {
  chartInstance?.setOption({
    series: [{ data: newData }]
  })
}, { deep: true })

// 窗口大小改变时，图表也要自适应
const handleResize = () => {
  chartInstance?.resize()
}

onMounted(() => {
  initChart()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  chartInstance?.dispose() // 销毁实例
})
</script>

<template>
  <!-- 图表容器，必须指定高度 -->
  <div ref="chartRef" style="width: 100%; height: 300px;"></div>
</template>