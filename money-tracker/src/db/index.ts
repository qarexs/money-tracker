// src/db/index.ts
import Dexie, { type Table } from 'dexie'
import type { Record, Category, Account } from '../models/types'

// 定义数据库类
export class FinanceDB extends Dexie {
  records!: Table<Record>
  categories!: Table<Category>
  accounts!: Table<Account>

  constructor() {
    super('MoneyTrackerDB') // 数据库名

    // 定义表结构 (Schema)
    // 注意：这里只需要列出【需要被索引/查询】的字段
    // id 是主键
    // [date+type] 是复合索引，用于按时间+类型快速查询
    this.version(1).stores({
      records: 'id, date, type, categoryId, accountId, [date+type]',
      categories: 'id, type, sort',
      accounts: 'id, sort'
    })
  }
}

// 导出单例对象
export const db = new FinanceDB()