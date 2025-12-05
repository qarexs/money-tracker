<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import {
  NList, NListItem, NThing, NButton, NIcon, NTag, NModal, NForm, NFormItem, NInput, NColorPicker, NGrid, NGi, useMessage, NPopconfirm
} from 'naive-ui'
import { AddOutline, TrashOutline, CreateOutline } from '@vicons/ionicons5'
import * as Ionicons from '@vicons/ionicons5'
import IconSelector from '../IconSelector.vue' // 引入刚才写的组件
import { useCategoryStore } from '../../stores/categoryStore'
import { db } from '../../db'
import { v4 as uuidv4 } from 'uuid'

const message = useMessage()
const categoryStore = useCategoryStore()
const showModal = ref(false)
const isEdit = ref(false)

// 表单数据
const formModel = reactive({
  id: '',
  name: '',
  type: 'expense' as 'expense' | 'income',
  icon: 'FastFood',
  color: '#f56a00'
})

// 打开新增弹窗
const openAdd = () => {
  isEdit.value = false
  formModel.id = uuidv4()
  formModel.name = ''
  formModel.type = 'expense'
  formModel.icon = 'FastFood'
  formModel.color = '#f56a00'
  showModal.value = true
}

// 提交保存
const handleSubmit = async () => {
  if (!formModel.name) return message.warning('请输入名称')

  try {
    const data = { ...formModel, isSystem: false, sort: 99 } // 自定义分类默认非系统，排序放后面
    if (isEdit.value) {
      await db.categories.update(formModel.id, data)
    } else {
      await db.categories.add(data)
    }

    message.success('保存成功')
    showModal.value = false
    categoryStore.fetchCategories() // 刷新 Store
  } catch (e) {
    message.error('保存失败')
  }
}

// 删除
const handleDelete = async (id: string) => {
  await db.categories.delete(id)
  categoryStore.fetchCategories()
  message.success('已删除')
}

// 辅助：获取图标
const getIcon = (name: string) => (Ionicons as any)[name + 'Outline'] || Ionicons.HelpCircleOutline
</script>

<template>
  <div>
    <div class="flex justify-between items-center mb-4">
      <div class="text-gray-500">自定义您的支出和收入分类</div>
      <n-button type="primary" size="small" @click="openAdd">
        <template #icon><n-icon><AddOutline /></n-icon></template>
        新增分类
      </n-button>
    </div>

    <!-- 分类列表 (支出) -->
    <h3 class="font-bold mb-2 mt-4">支出分类</h3>
    <n-grid :cols="4" :x-gap="12" :y-gap="12">
      <n-gi v-for="cat in categoryStore.expenseCategories" :key="cat.id">
        <div class="border rounded p-3 flex items-center justify-between bg-white hover:shadow-sm">
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-full flex items-center justify-center text-white" :style="{background: cat.color}">
              <n-icon :component="getIcon(cat.icon)" />
            </div>
            <span>{{ cat.name }}</span>
          </div>
          <!-- 只有非系统预设的才能删除 -->
          <n-popconfirm v-if="!cat.isSystem" @positive-click="handleDelete(cat.id)">
            <template #trigger>
              <n-icon class="cursor-pointer text-gray-400 hover:text-red-500"><TrashOutline /></n-icon>
            </template>
            确定删除该分类吗？
          </n-popconfirm>
        </div>
      </n-gi>
    </n-grid>

    <!-- 弹窗 -->
    <n-modal v-model:show="showModal" preset="card" title="编辑分类" style="width: 500px">
      <n-form>
        <n-form-item label="类型">
          <n-grid :cols="2" :x-gap="12" class="w-full">
            <n-gi><div class="border p-2 text-center cursor-pointer rounded" :class="formModel.type === 'expense' ? 'bg-red-50 border-red-500 text-red-600' : ''" @click="formModel.type='expense'">支出</div></n-gi>
            <n-gi><div class="border p-2 text-center cursor-pointer rounded" :class="formModel.type === 'income' ? 'bg-green-50 border-green-500 text-green-600' : ''" @click="formModel.type='income'">收入</div></n-gi>
          </n-grid>
        </n-form-item>

        <n-form-item label="名称">
          <n-input v-model:value="formModel.name" placeholder="例如：数码产品" />
        </n-form-item>

        <n-form-item label="图标">
          <IconSelector v-model:value="formModel.icon" />
        </n-form-item>

        <n-form-item label="颜色">
          <n-color-picker v-model:value="formModel.color" :show-alpha="false" :swatches="['#f5222d', '#fa8c16', '#fadb14', '#52c41a', '#1890ff', '#722ed1']" />
        </n-form-item>
      </n-form>
      <template #footer>
        <n-button type="primary" block @click="handleSubmit">保存</n-button>
      </template>
    </n-modal>
  </div>
</template>