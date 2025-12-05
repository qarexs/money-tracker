<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { 
  NModal, NTabs, NTabPane, NForm, NFormItem, 
  NInputNumber, NDatePicker, NSelect, NInput, NButton, 
  useMessage, NGrid, NGi 
} from 'naive-ui'
import { useCategoryStore } from '../stores/categoryStore'
import { useAccountStore } from '../stores/accountStore'
import { RecordService } from '../services/recordService'
import type { Record } from '../models/types'
import { useTagStore } from '../stores/tagStore'

const tagStore = useTagStore()
const message = useMessage()
const categoryStore = useCategoryStore()
const accountStore = useAccountStore()

// 控制弹窗显示
const showModal = ref(false)

// 表单数据模型
const formModel = reactive({
  type: 'expense' as 'expense' | 'income',
  amount: 0,
  categoryId: null as string | null, // 选中的分类ID
  accountId: null as string | null,  // 选中的账户ID
  date: Date.now(),
  tags: [] as string[],
  remark: ''
})

// 打开弹窗的方法（暴露给父组件调用）
const open = () => {
  showModal.value = true
  // 每次打开时，重新拉取一下最新的分类和账户数据，防止有更新
  categoryStore.fetchCategories()
  accountStore.fetchAccounts()
  tagStore.fetchTags()
  
  // 如果账户没选，默认选第一个
  if (!formModel.accountId && accountStore.accounts.length > 0) {
    formModel.accountId = accountStore.accounts[0].id
  }
}

// 关闭弹窗
const close = () => {
  showModal.value = false
}

// 提交保存
const handleSubmit = async () => {
  // 简单的校验
  if (formModel.amount <= 0) {
    message.warning('金额必须大于0')
    return
  }
  if (!formModel.categoryId) {
    message.warning('请选择分类')
    return
  }
  if (!formModel.accountId) {
    message.warning('请选择账户')
    return
  }

  try {
    // 调用 Service 层写入数据库
    await RecordService.addRecord({
      type: formModel.type,
      amount: formModel.amount,
      categoryId: formModel.categoryId,
      accountId: formModel.accountId,
      date: new Date(formModel.date).toISOString(), // 转 ISO 字符串存储
      tags: formModel.tags,
      remark: formModel.remark
    })

    message.success('记账成功！')
    
    // 记完账后，刷新一下账户余额显示 (如果用户当前在 Accounts 页面的话)
    accountStore.fetchAccounts()
    
    // 重置金额，方便下一笔
    formModel.amount = 0
    formModel.remark = ''
    close()
  } catch (e) {
    console.error(e)
    message.error('保存失败')
  }
}

// 暴露 open 方法给父组件
defineExpose({ open })
</script>

<template>
  <n-modal v-model:show="showModal" preset="card" title="记一笔" style="width: 600px">
    
    <!-- 1. 收入/支出 切换 -->
    <n-tabs v-model:value="formModel.type" type="segment" animated>
      <n-tab-pane name="expense" tab="支出" />
      <n-tab-pane name="income" tab="收入" />
    </n-tabs>

    <n-form class="mt-4">
      <!-- 2. 金额输入 -->
      <n-form-item label="金额">
        <n-input-number 
          v-model:value="formModel.amount" 
          :precision="2" 
          :show-button="false"
          placeholder="0.00"
          class="text-xl font-bold"
          style="width: 100%"
        >
          <template #prefix>¥</template>
        </n-input-number>
      </n-form-item>

      <!-- 3. 分类选择 (使用 Grid 按钮组，比下拉框好用) -->
      <n-form-item label="分类">
        <!-- 如果是支出，显示支出分类；如果是收入，显示收入分类 -->
        <n-grid :cols="4" :x-gap="8" :y-gap="8">
          <n-gi 
            v-for="cat in (formModel.type === 'expense' ? categoryStore.expenseCategories : categoryStore.incomeCategories)" 
            :key="cat.id"
          >
            <div 
              class="cursor-pointer border rounded p-2 text-center transition-all hover:bg-gray-50"
              :class="formModel.categoryId === cat.id ? 'border-green-500 bg-green-50 text-green-600' : 'border-gray-200'"
              @click="formModel.categoryId = cat.id"
            >
              <!-- 这里以后可以放图标 -->
              <div class="text-sm">{{ cat.name }}</div>
            </div>
          </n-gi>
        </n-grid>
      </n-form-item>

      <!-- === 新增：标签输入框 === -->
      <n-form-item label="标签">
        <n-select
            v-model:value="formModel.tags"
            multiple
            filterable
            tag
            placeholder="输入标签后回车，或选择已有标签"
            :options="tagStore.options"
        />
      </n-form-item>

      <!-- 4. 账户与时间 -->
      <n-grid :cols="2" :x-gap="12">
        <n-gi>
          <n-form-item label="账户">
            <n-select 
              v-model:value="formModel.accountId" 
              :options="accountStore.accounts.map(a => ({ label: a.name, value: a.id }))" 
            />
          </n-form-item>
        </n-gi>
        <n-gi>
          <n-form-item label="日期">
            <n-date-picker v-model:value="formModel.date" type="datetime" style="width: 100%"/>
          </n-form-item>
        </n-gi>
      </n-grid>

      <!-- 5. 备注 -->
      <n-form-item label="备注">
        <n-input v-model:value="formModel.remark" type="textarea" placeholder="写点什么..." />
      </n-form-item>

    </n-form>

    <!-- 底部按钮 -->
    <template #footer>
      <div class="flex justify-end gap-2">
        <n-button @click="close">取消</n-button>
        <n-button type="primary" @click="handleSubmit">保存</n-button>
      </div>
    </template>
  </n-modal>
</template>