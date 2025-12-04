import { defineStore } from 'pinia'
import { ref } from 'vue'
import dayjs from 'dayjs'

export const useAppStore = defineStore('app', () => {
  // 默认当前月的时间戳
  const currentMonth = ref(Date.now())

  // 获取月份的开始和结束时间 (YYYY-MM-DD)
  // 供 Service 层查询使用
  const getMonthRange = () => {
    const date = dayjs(currentMonth.value)
    return {
      start: date.startOf('month').toISOString(),
      end: date.endOf('month').toISOString()
    }
  }

  return { currentMonth, getMonthRange }
})