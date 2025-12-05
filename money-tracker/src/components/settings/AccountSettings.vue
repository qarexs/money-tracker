<script setup lang="ts">
import { ref, reactive } from 'vue'
import {
  NButton, NIcon, NGrid, NGi, NModal, NForm, NFormItem, NInput, NInputNumber, NColorPicker, NSelect, useMessage, NPopconfirm
} from 'naive-ui'
import { AddOutline, TrashOutline } from '@vicons/ionicons5'
import * as Ionicons from '@vicons/ionicons5'
import IconSelector from '../IconSelector.vue'
import { useAccountStore } from '../../stores/accountStore'
import { db } from '../../db'
import { v4 as uuidv4 } from 'uuid'

const message = useMessage()
const accountStore = useAccountStore()
const showModal = ref(false)

// 账户类型定义
const accountTypeOptions = [
  { label: '普通资产 (现金、储蓄卡、微信)', value: 'asset' },
  { label: '负债账户 (信用卡、花呗、白条)', value: 'debt' }
]

const formModel = reactive({
  id: '',
  name: '',
  groupType: 'asset', // 这是一个辅助字段，用于 UI 区分资产/负债
  balance: 0,
  icon: 'Wallet',
  color: '#1890ff'
})

const openAdd = () => {
  formModel.id = uuidv4()
  formModel.name = ''
  formModel.groupType = 'asset'
  formModel.balance = 0
  formModel.icon = 'Wallet'
  formModel.color = '#1890ff'
  showModal.value = true
}

const handleSubmit = async () => {
  if (!formModel.name) return message.warning('请输入名称')

  try {
    // 逻辑转换：根据用户选择的 groupType 映射到数据库的 type 字段
    // 实际上我们可以简化：
    // 如果选了负债，我们把类型存为 'credit'，如果是资产，存为 'bank' (或者根据图标来细分，这里简化统称)
    const dbType = formModel.groupType === 'debt' ? 'credit' : 'bank'

    // 如果是负债账户，用户输入的通常是"欠了多少"，所以存库时可能是负数？
    // 或者我们规定：用户输入的是"当前余额"。如果是信用卡，欠款1000就输入 -1000。
    // 为了体验好，我们在 UI 上可以提示用户。

    await db.accounts.add({
      id: formModel.id,
      name: formModel.name,
      type: dbType as any,
      balance: formModel.balance,
      initialBalance: formModel.balance,
      icon: formModel.icon,
      color: formModel.color,
      currency: 'CNY',
      includeInTotal: true,
      isArchived: false,
      sort: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    })

    message.success('账户添加成功')
    showModal.value = false
    accountStore.fetchAccounts()
  } catch (e) {
    message.error('失败')
  }
}

const handleDelete = async (id: string) => {
  // 检查该账户下是否有账单，如果有最好提示用户不能删，或者级联删除（这里先做简单删除）
  await db.accounts.delete(id)
  accountStore.fetchAccounts()
  message.success('已删除')
}

const getIcon = (name: string) => (Ionicons as any)[name + 'Outline'] || Ionicons.HelpCircleOutline
</script>

<template>
  <div>
    <div class="flex justify-between items-center mb-4">
      <div class="text-gray-500">管理您的资产和负债账户</div>
      <n-button type="primary" size="small" @click="openAdd">
        <template #icon><n-icon><AddOutline /></n-icon></template>
        添加账户
      </n-button>
    </div>

    <!-- 账户列表 -->
    <n-grid :cols="3" :x-gap="12" :y-gap="12">
      <n-gi v-for="acc in accountStore.accounts" :key="acc.id">
        <div class="border rounded p-4 bg-white relative group">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full flex items-center justify-center text-white" :style="{background: acc.color}">
              <n-icon size="20" :component="getIcon(acc.icon)" />
            </div>
            <div>
              <div class="font-bold">{{ acc.name }}</div>
              <div class="text-xs" :class="acc.balance >= 0 ? 'text-green-600' : 'text-red-500'">
                余额: {{ acc.balance }}
              </div>
            </div>
          </div>

          <div class="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <n-popconfirm @positive-click="handleDelete(acc.id)">
              <template #trigger>
                <n-button circle size="tiny" type="error" quaternary><template #icon><n-icon><TrashOutline/></n-icon></template></n-button>
              </template>
              删除账户会影响关联的账单，确定吗？
            </n-popconfirm>
          </div>
        </div>
      </n-gi>
    </n-grid>

    <!-- 弹窗 -->
    <n-modal v-model:show="showModal" preset="card" title="添加账户" style="width: 500px">
      <n-form>
        <n-form-item label="账户性质">
          <n-select v-model:value="formModel.groupType" :options="accountTypeOptions" />
        </n-form-item>

        <n-form-item label="账户名称">
          <n-input v-model:value="formModel.name" placeholder="例如：招商银行、花呗" />
        </n-form-item>

        <n-form-item label="当前余额">
          <n-input-number v-model:value="formModel.balance" placeholder="0.00" style="width: 100%">
            <template #prefix>¥</template>
          </n-input-number>
        </n-form-item>
        <div class="text-xs text-gray-400 mb-4 -mt-4">
          如果是信用卡或负债，欠款请输入负数（例如 -2000）
        </div>

        <n-form-item label="图标">
          <IconSelector v-model:value="formModel.icon" />
        </n-form-item>

        <n-form-item label="卡片颜色">
          <n-color-picker v-model:value="formModel.color" :show-alpha="false" :swatches="['#1890ff', '#52c41a', '#fa8c16', '#f5222d', '#2f54eb']" />
        </n-form-item>
      </n-form>
      <template #footer>
        <n-button type="primary" block @click="handleSubmit">保存</n-button>
      </template>
    </n-modal>
  </div>
</template>