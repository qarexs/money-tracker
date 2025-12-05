<script setup lang="ts">
import { defineProps, defineEmits } from 'vue'
import { NIcon, NScrollbar } from 'naive-ui'
import * as Ionicons from '@vicons/ionicons5'

// 定义 Props: 当前选中的图标
defineProps<{
  value: string
}>()

// 定义事件: 选中图标
const emit = defineEmits(['update:value'])

// 预设一批常用图标名称 (可以根据需要继续扩充)
const iconList = [
  // 餐饮/生活
  'FastFood', 'Restaurant', 'Beer', 'Cafe', 'Cart', 'Bag', 'Shirt', 'Glasses',
  // 交通/出行
  'Bus', 'Car', 'Airplane', 'Bicycle', 'Train', 'Walk', 'Map',
  // 居家/服务
  'Home', 'Bed', 'Build', 'Hammer', 'Construct', 'Trash',
  // 金融/工作
  'Card', 'Cash', 'Wallet', 'StatsChart', 'TrendingUp', 'Briefcase', 'Laptop',
  // 娱乐/其他
  'GameController', 'MusicalNotes', 'Film', 'Football', 'Gift', 'Heart', 'Paw', 'School', 'Medkit'
]

// 动态获取组件
const getIcon = (name: string) => (Ionicons as any)[name + 'Outline'] || Ionicons.HelpCircleOutline
</script>

<template>
  <div class="border rounded-lg p-2 bg-gray-50">
    <n-scrollbar style="max-height: 200px">
      <div class="grid grid-cols-6 gap-2">
        <div
            v-for="name in iconList"
            :key="name"
            class="cursor-pointer p-2 rounded flex items-center justify-center transition-colors hover:bg-white hover:shadow-sm"
            :class="value === name ? 'bg-green-100 text-green-600 ring-1 ring-green-500' : 'text-gray-500'"
            @click="emit('update:value', name)"
        >
          <n-icon size="24" :component="getIcon(name)" />
        </div>
      </div>
    </n-scrollbar>
  </div>
</template>