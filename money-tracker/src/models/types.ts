/**
 * 财务系统核心数据模型
 * 包含账目记录、分类、账户等基础数据结构
 */

/**
 * 账目记录模型
 * 描述一笔财务交易的完整信息（收入/支出/转账）
 */
export interface Record {
    /** 记录唯一标识 */
    id: string;

    /**
     * 交易类型
     * - income: 收入（如工资、奖金）
     * - expense: 支出（如餐饮、交通）
     * - transfer: 转账（账户间资金转移）
     */
    type: 'income' | 'expense' | 'transfer';

    /** 交易金额（单位：元，精确到分） */
    amount: number;

    /** 关联的分类ID */
    categoryId: string;

    /** 发起交易的账户ID */
    accountId: string;

    /**
     * 转账目标账户ID
     * 仅当 type 为 transfer 时必填
     */
    targetAccountId?: string;

    /** 交易日期时间（格式：YYYY-MM-DD HH:mm:ss） */
    date: string;

    /** 交易备注（可选，如“午餐”“房租”） */
    remark?: string;

    /** 交易标签（可选，用于多维度分类） */
    tags?: string[];

    /** 创建时间戳（毫秒，用于排序和追溯） */
    createdAt: number;

    /** 更新时间戳（毫秒，用于记录修改历史） */
    updatedAt: number;
}

/**
 * 分类模型
 * 用于对账目进行分类管理（如餐饮、交通、工资）
 */
export interface Category {
    /** 分类唯一标识 */
    id: string;

    /** 分类名称（如“餐饮”“工资”） */
    name: string;

    /**
     * 分类类型
     * - income: 收入分类（如工资、奖金）
     * - expense: 支出分类（如餐饮、交通）
     */
    type: 'income' | 'expense';

    /** 分类图标名称（如“Food”“Salary”，对应前端图标库） */
    icon: string;

    /** 分类颜色代码（如 #FF6B6B，用于前端展示） */
    color: string;

    /** 排序字段（数字越小，排序越靠前） */
    sort: number;

    /** 是否为系统预设分类（系统分类不可删除） */
    isSystem: boolean;
}

/**
 * 账户模型
 * 描述用户的财务账户（如现金、银行卡、支付宝）
 */
export interface Account {
    /** 账户唯一标识 */
    id: string;

    /** 账户名称（如“招商银行储蓄卡”“支付宝”） */
    name: string;

    /**
     * 账户类型
     * - cash: 现金
     * - bank: 银行卡
     * - credit: 信用卡
     * - digital: 数字钱包（如支付宝、微信）
     * - investment: 投资账户（如股票、基金）
     */
    type: 'cash' | 'bank' | 'credit' | 'digital' | 'investment';

    /** 当前账户余额（单位：元，精确到分） */
    balance: number;

    /** 账户初始余额（单位：元，创建账户时的初始金额） */
    initialBalance: number;

    /** 货币类型（如 CNY 人民币、USD 美元） */
    currency: string;

    /** 账户颜色代码（用于前端展示区分） */
    color: string;

    icon: string

    /** 是否计入总资产统计（如信用卡欠款可不计入） */
    includeInTotal: boolean;

    /** 排序字段（数字越小，排序越靠前） */
    sort: number;

    isArchived?: boolean
    createdAt?: string
    updatedAt?: string



}

/**
 * 账目记录视图模型（VO = View Object）
 * 扩展自 Record 接口，包含前端展示所需的关联数据
 * 用于避免前端频繁查询关联表，提高渲染效率
 */
export interface RecordVO extends Record {
    /** 关联分类名称（如“餐饮”，来自 Category.name） */
    categoryName: string;

    /** 关联分类图标（如“Food”，来自 Category.icon） */
    categoryIcon: string;

    /** 关联分类颜色（如 #FF6B6B，来自 Category.color） */
    categoryColor: string;

    /** 关联账户名称（如“支付宝”，来自 Account.name） */
    accountName: string;
}