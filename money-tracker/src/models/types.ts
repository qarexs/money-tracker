// 1. 账目记录
export interface Record {
  id: string
  type: 'income' | 'expense' | 'transfer' // 收入 | 支出 | 转账
  amount: number
  categoryId: string
  accountId: string
  targetAccountId?: string // 转账目标账户
  date: string             // 格式: "2023-10-24 12:00:00"
  remark?: string
  tags?: string[]
  createdAt: number        // 时间戳，方便排序
  updatedAt: number
}

// 2. 分类
export interface Category {
  id: string
  name: string
  type: 'income' | 'expense'
  icon: string             // 图标名称，例如 "Food"
  color: string            // 颜色代码
  sort: number             // 排序字段
  isSystem: boolean        // 系统预设分类（不可删除）
}

// 3. 账户
export interface Account {
  id: string
  name: string
  type: 'cash' | 'bank' | 'credit' | 'digital' | 'investment'
  balance: number          // 当前余额
  initialBalance: number   // 初始余额
  currency: string         // CNY
  color: string
  includeInTotal: boolean  // 是否计入总资产
  sort: number
}

// 扩展 Record 接口，包含展示所需的冗余字段
// 相当于 Java 的 UserVO extends UserEntity
export interface RecordVO extends Record {
  categoryName: string
  categoryIcon: string
  categoryColor: string
  accountName: string
}

