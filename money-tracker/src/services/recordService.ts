import { db } from '../db'
import type { Record } from '../models/types'
import { v4 as uuidv4 } from 'uuid'
import dayjs from 'dayjs'
import { useCategoryStore } from '../stores/categoryStore'
import { useAccountStore } from '../stores/accountStore'
import type { RecordVO } from '../models/types'


export class RecordService {
  
  /**
   * 核心方法：记一笔
   * @param recordDTO 前端传来的数据对象 (不含 ID 等系统字段)
   */
  static async addRecord(recordDTO: Omit<Record, 'id' | 'createdAt' | 'updatedAt'>) {
    
    // 开启事务：涉及 records 表和 accounts 表
    await db.transaction('rw', db.records, db.accounts, async () => {
      
      const now = Date.now()
      
      // 1. 插入流水记录
      await db.records.add({
        ...recordDTO,
        id: uuidv4(),
        createdAt: now,
        updatedAt: now
      })

      // 2. 查找对应的账户
      const account = await db.accounts.get(recordDTO.accountId)
      if (!account) throw new Error('账户不存在')

      // 3. 计算新余额
      let newBalance = account.balance
      if (recordDTO.type === 'expense') {
        newBalance -= recordDTO.amount
      } else if (recordDTO.type === 'income') {
        newBalance += recordDTO.amount
      }
      // (暂时不处理转账)

      // 4. 更新账户余额
      await db.accounts.update(recordDTO.accountId, { 
        balance: newBalance 
      })
    })
  }
  /**
   * 查询账单列表 (支持分页或按月筛选，这里先做个简单的查全部并倒序)
   */
  static async list(range?: { start: string, end: string }): Promise<RecordVO[]> {
    let query = db.records.orderBy('date').reverse()
    // 如果有时间范围，就进行筛选
    // Dexie 的 between 是左闭右开，所以 end 要注意
    if (range) {
      query = db.records
        .where('date')
        .between(range.start, range.end, true, true) // true, true 表示包含边界
        .reverse()
    }
    // 1. 取出所有原始记录
    const records = await query.toArray()
    
    // 2. 准备缓存数据 (避免 N+1 查询问题)
    // 注意：Store 是 Pinia 管理的，这里需要确保 Store 已经初始化过数据
    // 在实际项目中，可能需要判断 store.categories.length 是否为 0，是的话先 fetch
    const categoryStore = useCategoryStore()
    const accountStore = useAccountStore()
    
    if (categoryStore.expenseCategories.length === 0) await categoryStore.fetchCategories()
    if (accountStore.accounts.length === 0) await accountStore.fetchAccounts()

    const allCategories = [...categoryStore.expenseCategories, ...categoryStore.incomeCategories]
    
    // 3. 组装 VO (Java Stream map 风格)
    return records.map(r => {
      const category = allCategories.find(c => c.id === r.categoryId)
      const account = accountStore.accounts.find(a => a.id === r.accountId)
      
      return {
        ...r,
        categoryName: category?.name || '未知分类',
        categoryIcon: category?.icon || 'HelpCircle',
        categoryColor: category?.color || '#999',
        accountName: account?.name || '未知账户'
      }
    })
  }

  /**
   * 删除记录并回滚余额
   */
  static async deleteRecord(id: string) {
    return await db.transaction('rw', db.records, db.accounts, async () => {
      // 1. 先查出这条记录 (我们需要知道它金额多少，属于哪个账户)
      const record = await db.records.get(id)
      if (!record) throw new Error('记录不存在')

      // 2. 获取对应账户
      const account = await db.accounts.get(record.accountId)
      
      // 3. 回滚余额 (Reverse Operation)
      if (account) {
        let newBalance = account.balance
        
        // 如果是支出，删了就要加回来；如果是收入，删了就要扣掉
        if (record.type === 'expense') {
          newBalance += record.amount
        } else if (record.type === 'income') {
          newBalance -= record.amount
        }
        
        // 更新账户
        await db.accounts.update(record.accountId, { balance: newBalance })
      }

      // 4. 物理删除记录
      await db.records.delete(id)
    })
  }
}
