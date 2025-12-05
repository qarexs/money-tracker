// src/services/initDataService.ts
import { db } from '../db'
import { v4 as uuidv4 } from 'uuid'
import type { Category, Account } from '../models/types'

// 预设的支出分类
const defaultExpenseCategories = [
  { name: '餐饮', icon: 'FastFood', color: '#f56a00' },
  { name: '购物', icon: 'Bag', color: '#722ed1' },
  { name: '交通', icon: 'Bus', color: '#1890ff' },
  { name: '住房', icon: 'Home', color: '#faad14' },
  { name: '娱乐', icon: 'GameController', color: '#eb2f96' },
  { name: '医疗', icon: 'Medkit', color: '#ff4d4f' },
]

// 预设的账户
const defaultAccounts = [
  { name: '现金钱包', type: 'cash', balance: 0, color: '#1890ff', icon: 'Wallet' },
  { name: '微信零钱', type: 'digital', balance: 0, color: '#52c41a', icon: 'Chatbubbles' },
  { name: '支付宝', type: 'digital', balance: 0, color: '#1677ff', icon: 'Card'  },
  { name: '信用卡', type: 'credit', balance: 0, color: '#f5222d', icon: 'Card' }, // 负债通常也是 0 起步，记账时变负
]

export class InitDataService {
  
  // 检查并初始化数据
  static async init() {
    // 1. 检查分类表是否为空
    const count = await db.categories.count()
    if (count === 0) {
      console.log('检测到数据库为空，正在写入默认分类...')
      const categories: Category[] = defaultExpenseCategories.map((c, index) => ({
        id: uuidv4(),
        name: c.name,
        type: 'expense',
        icon: c.icon,
        color: c.color,
        sort: index,
        isSystem: true
      }))

      // 批量插入
      await db.categories.bulkAdd(categories)
    }

    // 2. 检查账户表
    const accountCount = await db.accounts.count()
    if (accountCount === 0) {
      console.log('正在写入默认账户...')
      const accounts: Account[] = defaultAccounts.map((a, index) => ({
        id: uuidv4(),
        name: a.name,
        type: a.type as any,
        balance: a.balance,
        initialBalance: a.balance,
        currency: 'CNY',
        color: a.color,
          icon: a.icon,
          includeInTotal: true,
        sort: index,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()

      }))

      await db.accounts.bulkAdd(accounts)
    }
  }
}