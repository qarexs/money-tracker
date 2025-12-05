<!-- src/components/TransactionItem.vue -->
<script setup lang="ts">
import { defineProps, defineEmits } from 'vue' // 引入 defineEmits
import { NIcon, NPopconfirm, NButton, useMessage } from 'naive-ui'
import { TrashOutline } from '@vicons/ionicons5'
import * as Ionicons from '@vicons/ionicons5'
import type { RecordVO } from '../models/types'
import { RecordService } from '../services/recordService' // 引入 Service
import dayjs from 'dayjs'
import { NTag, NSpace } from 'naive-ui'

const props = defineProps<{
  record: RecordVO
}>()
// 定义事件：通知父组件刷新
const emit = defineEmits(['delete-success'])
const message = useMessage()

// 删除处理逻辑
const handleDelete = async () => {
  try {
    await RecordService.deleteRecord(props.record.id)
    message.success('已删除')
    // 抛出事件
    emit('delete-success')
  } catch (e) {
    message.error('删除失败')
  }
}

// 动态获取图标组件
// 这里的逻辑是：数据库存字符串 "FastFood"，我们从库里取出对应的组件对象
function getIconComponent(iconName: string) {
  return (Ionicons as any)[iconName] || Ionicons.HelpCircleOutline
}

// 格式化时间 (例如: 10-24 12:30)
const formatTime = (isoString: string) => {
  return dayjs(isoString).format('MM-DD HH:mm')
}
</script>

<template>
  <div class="group flex justify-between items-center p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors border-b border-gray-50 last:border-0">
    <!-- 左侧：图标 + 信息 -->
    <div class="flex items-center gap-3">
      <!-- 圆形图标底座 -->
      <div 
        class="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-sm"
        :style="{ backgroundColor: record.categoryColor }"
      >
        <n-icon size="20" :component="getIconComponent(record.categoryIcon)" />
      </div>
      
      <div>
        <div class="font-medium text-gray-800">{{ record.categoryName }}</div>
        <div class="text-xs text-gray-400 flex items-center gap-2 mt-1">
          <span>{{ formatTime(record.date) }}</span>
          <span>·</span>
          <span>{{ record.accountName }}</span>
          <!-- 标签展示区 -->
          <div v-if="record.tags && record.tags.length > 0" class="flex gap-1">
            <!-- size="small" :bordered="false" 让它看起来轻量一点 -->
            <n-tag
                v-for="tag in record.tags"
                :key="tag"
                size="small"
                :bordered="false"
                type="info"
                class="scale-90 origin-left"
            >
              #{{ tag }}
            </n-tag>

          </div>
          <span v-if="record.remark" class="text-gray-300">| {{ record.remark }}</span>
        </div>
      </div>
    </div>

    <div class="flex items-center gap-4">
      
      <!-- 金额 -->
      <div 
        class="font-bold font-mono text-base"
        :class="record.type === 'expense' ? 'text-red-500' : 'text-green-600'"
      >
        {{ record.type === 'expense' ? '-' : '+' }} {{ record.amount.toFixed(2) }}
      </div>

      <!-- 删除按钮：默认 opacity-0 (透明)，group-hover 时变为 opacity-100 -->
      <!-- @click.stop 阻止冒泡，防止触发整行的点击事件 -->
      <div class="opacity-0 group-hover:opacity-100 transition-opacity" @click.stop>
        <n-popconfirm @positive-click="handleDelete">
          <template #trigger>
            <n-button circle size="tiny" type="error" quaternary>
              <template #icon><n-icon><TrashOutline /></n-icon></template>
            </n-button>
          </template>
          确定要删除这笔账单吗？账户余额也会回滚。
        </n-popconfirm>
      </div>

    </div>
    <!-- 支出显示红色，收入显示绿色 -->
    <div 
      class="font-bold font-mono text-base"
      :class="record.type === 'expense' ? 'text-red-500' : 'text-green-600'"
    >
      {{ record.type === 'expense' ? '-' : '+' }} {{ record.amount.toFixed(2) }}
    </div>
  </div>
</template>