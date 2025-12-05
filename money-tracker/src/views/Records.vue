<script setup lang="ts">
import {ref, onMounted, computed} from 'vue'
import { NCard, NEmpty, NSpin } from 'naive-ui'
import { RecordService } from '../services/recordService'
import type { RecordVO } from '../models/types'
import TransactionItem from '../components/TransactionItem.vue' // 引入刚才封装的组件
import dayjs from 'dayjs'
import { watch } from 'vue' // 引入 watch
import { useAppStore } from '../stores/appStore'
import { useTagStore } from '../stores/tagStore'

const tagStore = useTagStore()
const appStore = useAppStore()

const selectedTag = ref()
// 数据状态
const loading = ref(true)
const groupedRecords = ref<Record<string, RecordVO[]>>({}) // Map<String, List<RecordVO>>

// 加载数据
const loadData = async () => {
  loading.value = true
  try {
    // 从 Store 获取当前月份的起止时间
    const range = appStore.getMonthRange()
    
    // 传给 Service
    const list = await RecordService.list(range)
    
    // 按日期分组 (key = '2023-10-24')
    const groups: Record<string, RecordVO[]> = {}
    list.forEach(item => {
      const dayKey = dayjs(item.date).format('YYYY-MM-DD')
      if (!groups[dayKey]) groups[dayKey] = []
      groups[dayKey].push(item)
    })
    //标签过滤
    if (selectedTag.value) {
      list.filter(r => r.tags && r.tags.includes(selectedTag.value))
    }


    groupedRecords.value = groups
  } finally {
    loading.value = false
  }
}
// 核心：监听月份变化，一旦变化立即重新加载数据
watch(() => appStore.currentMonth, () => {
  loadData()
})


onMounted(() => {
  loadData()
})

// 计算每天的总收支 (辅助显示)
const getDayStats = (list: RecordVO[]) => {
  const expense = list.filter(r => r.type === 'expense').reduce((sum, r) => sum + r.amount, 0)
  const income = list.filter(r => r.type === 'income').reduce((sum, r) => sum + r.amount, 0)
  return `支 ${expense.toFixed(0)} / 收 ${income.toFixed(0)}`
}

// 格式化日期标题 (今天/昨天/星期几)
const formatDateTitle = (dateStr: string) => {
  const date = dayjs(dateStr)
  if (date.isSame(dayjs(), 'day')) return '今天'
  if (date.isSame(dayjs().subtract(1, 'day'), 'day')) return '昨天'
  return date.format('MM月DD日 dddd') // dddd 是星期几
}




</script>

<template>
  <div class="records-page max-w-3xl mx-auto"> <!-- 限制最大宽度，居中显示，更好看 -->
    
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold">账单流水</h2>
      <!-- 这里以后可以放月份选择器 -->
      <n-select
          v-model:value="selectedTag"
          :options="tagStore.options"
          placeholder="按标签筛选"
          clearable
          @update:value="loadData"
      />
    </div>

    <n-spin :show="loading">
      <div v-if="Object.keys(groupedRecords).length > 0">
        
        <!-- 外层循环：按天遍历 -->
        <div v-for="(records, date) in groupedRecords" :key="date" class="mb-6">
          
          <!-- 日期头 (Header) -->
          <div class="flex justify-between items-center mb-2 px-2 text-gray-500 text-sm">
            <div class="font-bold">{{ formatDateTitle(String(date)) }}</div>
            <div>{{ getDayStats(records) }}</div>
          </div>

          <!-- 列表卡片 -->
          <n-card :content-style="{ padding: '0' }" bordered>
            <!-- 内层循环：当天的记录 -->
            <!-- 这里直接复用了 TransactionItem -->
            <TransactionItem 
              v-for="record in records" 
              :key="record.id" 
              :record="record" 
              @delete-success="loadData" 
            />
          </n-card>
        </div>
        
      </div>

      <n-empty v-else description="还没有记过账呢" class="mt-20" />
    </n-spin>

  </div>
</template>