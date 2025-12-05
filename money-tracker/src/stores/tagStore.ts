// src/stores/tagStore.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { db } from '../db'

export interface TagOption {
    label: string
    value: string
}

export const useTagStore = defineStore('tag', () => {
    const options = ref<TagOption[]>([])

    // 聚合所有已存在的标签
    async function fetchTags() {
        // 1. 只查询 tags 字段不为空的记录 (Dexie 性能优化)
        // 这里简单处理：查所有，前端过滤。如果数据量巨大，需要 Dexie 高级索引
        const records = await db.records.toArray()

        // 2. 利用 Set 去重
        const tagSet = new Set<string>()
        records.forEach(r => {
            if (r.tags && Array.isArray(r.tags)) {
                r.tags.forEach(t => tagSet.add(t))
            }
        })

        // 3. 转换格式
        options.value = Array.from(tagSet).map(tag => ({
            label: tag,
            value: tag
        }))
    }

    return { options, fetchTags }
})