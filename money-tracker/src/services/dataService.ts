import { db } from '../db'
import dayjs from 'dayjs'

export class DataService {

    /**
     * 导出数据为 JSON 文件
     */
    static async exportData() {
        // 1. 并行获取所有表的数据
        const [records, accounts, categories] = await Promise.all([
            db.records.toArray(),
            db.accounts.toArray(),
            db.categories.toArray()
        ])

        // 2. 组装成一个对象 (Schema)
        const data = {
            meta: {
                version: '1.0',
                exportAt: new Date().toISOString(),
                appName: 'MoneyTracker'
            },
            payload: {
                records,
                accounts,
                categories
            }
        }

        // 3. 转换为 JSON 字符串
        const jsonStr = JSON.stringify(data, null, 2) // null, 2 表示格式化缩进，方便阅读

        // 4. 创建 Blob 对象 (相当于 Java 的 ByteArrayOutputStream)
        const blob = new Blob([jsonStr], { type: 'application/json' })

        // 5. 触发浏览器下载
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = `MoneyTracker_Backup_${dayjs().format('YYYYMMDD_HHmmss')}.json`
        document.body.appendChild(link)
        link.click()

        // 清理
        document.body.removeChild(link)
        URL.revokeObjectURL(url)
    }

    /**
     * 导入 JSON 数据 (全量覆盖模式)
     * @param file 用户上传的文件对象
     */
    static async importData(file: File) {
        return new Promise<void>((resolve, reject) => {
            const reader = new FileReader()

            // 读取完成后的回调
            reader.onload = async (e) => {
                try {
                    const jsonStr = e.target?.result as string
                    const data = JSON.parse(jsonStr)

                    // 简单的格式校验
                    if (!data.meta || !data.payload) {
                        throw new Error('无效的备份文件格式')
                    }

                    // 开启事务进行写入 (原子操作：要么全成功，要么全失败)
                    await db.transaction('rw', db.records, db.accounts, db.categories, async () => {
                        // 策略：先清空，再写入 (Restore 模式)
                        // 如果你想做 Merge 模式，逻辑会复杂很多，MVP 阶段建议先做覆盖
                        await db.records.clear()
                        await db.accounts.clear()
                        await db.categories.clear()

                        await db.records.bulkAdd(data.payload.records)
                        await db.accounts.bulkAdd(data.payload.accounts)
                        await db.categories.bulkAdd(data.payload.categories)
                    })

                    resolve()
                } catch (err) {
                    reject(err)
                }
            }

            reader.onerror = () => reject(new Error('文件读取失败'))

            // 开始读取文本
            reader.readAsText(file)
        })
    }
}