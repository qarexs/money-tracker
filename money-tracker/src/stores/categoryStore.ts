import { defineStore } from 'pinia'
import { ref } from 'vue'
import { db } from '../db'
import type { Category } from '../models/types'

export const useCategoryStore = defineStore('category', () => {
  const expenseCategories = ref<Category[]>([])
  const incomeCategories = ref<Category[]>([])

  async function fetchCategories() {
    // 一次性查出所有分类
    const all = await db.categories.orderBy('sort').toArray()
    // 分离支出和收入，方便前端 Tab 切换显示
    expenseCategories.value = all.filter(c => c.type === 'expense')
    incomeCategories.value = all.filter(c => c.type === 'income')
  }

  return { expenseCategories, incomeCategories, fetchCategories }
})