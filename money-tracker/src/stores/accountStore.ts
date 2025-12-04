// src/stores/accountStore.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { db } from '../db'
import type { Account } from '../models/types'

// defineStore 相当于定义一个 Spring @Service Bean
export const useAccountStore = defineStore('account', () => {
  // state: 相当于类的成员变量
  const accounts = ref<Account[]>([])

  // getters: 相当于计算属性 (例如计算总资产)
  const totalBalance = computed(() => {
    return accounts.value.reduce((sum, item) => sum + item.balance, 0)
  })

  // actions: 相当于业务方法
  async function fetchAccounts() {
    // 从 Dexie 数据库查出所有账户
    const data = await db.accounts.toArray()
    // 赋值给 state，界面会自动更新
    accounts.value = data
  }

  // 暴露给外部使用
  return {
    accounts,
    totalBalance,
    fetchAccounts
  }
})