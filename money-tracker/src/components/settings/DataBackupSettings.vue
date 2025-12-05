<!-- src/views/Settings.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import {
  NCard, NButton, NIcon, NSpace, NModal, NText, useMessage
} from 'naive-ui'
import {
  CloudDownloadOutline,
  CloudUploadOutline,
  AlertCircleOutline
} from '@vicons/ionicons5'
import { DataService } from '../../services/dataService.ts'
import { useAccountStore } from '../../stores/accountStore.ts'
import { useCategoryStore } from '../../stores/categoryStore.ts'

const message = useMessage()
const showConfirmModal = ref(false) // 控制确认弹窗
const tempFile = ref<File | null>(null) // 临时存一下用户选的文件
const fileInputRef = ref<HTMLInputElement | null>(null) // 对应 input DOM

// 1. 导出操作
const handleExport = async () => {
  try {
    await DataService.exportData()
    message.success('备份导出成功！请妥善保存')
  } catch (e) {
    message.error('导出失败')
  }
}

// 2. 触发文件选择
const triggerFileSelect = () => {
  fileInputRef.value?.click()
}

// 3. 监听文件选择变化
const handleFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (target.files && target.files.length > 0) {
    tempFile.value = target.files[0]
    showConfirmModal.value = true // 选完文件后，弹出确认框，防止手滑
    // 清空 input，否则下次选同一个文件不会触发 change 事件
    target.value = ''
  }
}

// 4. 确认导入
const confirmImport = async () => {
  if (!tempFile.value) return

  try {
    await DataService.importData(tempFile.value)
    message.success('数据恢复成功！')
    showConfirmModal.value = false

    // 暴力刷新：因为 Store 和 组件里的数据都旧了，
    // 最简单的同步方式是刷新页面，重新从 DB 加载
    setTimeout(() => {
      window.location.reload()
    }, 1000)

  } catch (e) {
    console.error(e)
    message.error('导入失败：文件格式错误或已损坏')
  }
}
</script>

<template>
  <div class="settings-page max-w-3xl mx-auto">
    <h2 class="text-2xl font-bold mb-6">设置</h2>

    <n-card title="数据备份与恢复" bordered>
      <div class="text-gray-500 mb-4">
        数据存储在您的本地浏览器中。为防止数据丢失（如清理缓存或更换设备），建议定期导出备份。
      </div>

      <n-space>
        <!-- 导出按钮 -->
        <n-button type="primary" secondary @click="handleExport">
          <template #icon>
            <n-icon><CloudDownloadOutline /></n-icon>
          </template>
          导出数据 (JSON)
        </n-button>

        <!-- 导入按钮 (点击触发隐藏的 input) -->
        <n-button type="warning" secondary @click="triggerFileSelect">
          <template #icon>
            <n-icon><CloudUploadOutline /></n-icon>
          </template>
          导入备份
        </n-button>
      </n-space>

      <!-- 隐藏的文件输入框 -->
      <input
          ref="fileInputRef"
          type="file"
          accept=".json"
          class="hidden"
          @change="handleFileChange"
      />
    </n-card>

    <!-- 导入确认弹窗 -->
    <n-modal v-model:show="showConfirmModal" preset="dialog" title="警告">
      <template #icon>
        <n-icon size="30" color="#f5222d"><AlertCircleOutline /></n-icon>
      </template>
      <div>
        <p>即将导入文件：<strong>{{ tempFile?.name }}</strong></p>
        <p class="text-red-500 mt-2">
          注意：导入操作将<strong>覆盖</strong>当前所有数据！此操作无法撤销。
        </p>
      </div>
      <template #action>
        <n-button @click="showConfirmModal = false">取消</n-button>
        <n-button type="error" @click="confirmImport">确认覆盖导入</n-button>
      </template>
    </n-modal>

  </div>
</template>