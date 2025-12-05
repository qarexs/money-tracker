<!-- src/layout/MainLayout.vue -->
<script setup lang="ts">
import { h, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { NButton } from 'naive-ui' // 别忘了引入 NButton
import { AddOutline} from '@vicons/ionicons5'
import AddRecordModal from '../components/AddRecordModal.vue' // 引入组件
import { NDatePicker } from 'naive-ui'
import { useAppStore } from '../stores/appStore'


// 关键修正：这里必须把用到的组件都 Import 进来
import { 
  NIcon, 
  NLayout, 
  NLayoutSider, 
  NLayoutHeader, 
  NLayoutContent, 
  NMenu 
} from 'naive-ui'
import { 
  BookOutline as BookIcon, 
  PieChartOutline as ChartIcon, 
  WalletOutline as WalletIcon,
  SettingsOutline as SettingsIcon
} from '@vicons/ionicons5'

const appStore = useAppStore()
// 定义菜单数据
const menuOptions = [
  {
    label: '仪表盘',
    key: 'dashboard',
    icon: () => h(NIcon, null, { default: () => h(ChartIcon) })
  },
  {
    label: '账单流水',
    key: 'records',
    icon: () => h(NIcon, null, { default: () => h(BookIcon) })
  },
  {
    label: '资产账户',
    key: 'accounts',
    icon: () => h(NIcon, null, { default: () => h(WalletIcon) })
  },
  {
    label: '系统设置',
    key: 'settings', // 对应 router 的 name
    icon: () => h(NIcon, null, { default: () => h(SettingsIcon) })
  }
]
const router = useRouter()
const route = useRoute()
function handleMenuUpdate(key: string) {
  router.push({ name: key })
}

// 定义弹窗的引用 (Ref)
const addRecordModalRef = ref<InstanceType<typeof AddRecordModal> | null>(null)
  // 点击按钮的处理函数
const openAddModal = () => {
  addRecordModalRef.value?.open()
}

const collapsed = ref(false)
</script>

<template>
  <!-- 整个容器占满全屏 -->
  <n-layout has-sider class="h-screen">
    
    <!-- 左侧边栏 -->
    <n-layout-sider
      bordered
      collapse-mode="width"
      :collapsed-width="64"
      :width="240"
      :collapsed="collapsed"
      show-trigger
      @collapse="collapsed = true"
      @expand="collapsed = false"
    >
      <!-- Logo 区域 -->
      <div class="h-16 flex items-center justify-center border-b border-gray-100">
        <span v-if="!collapsed" class="text-xl font-bold text-green-600">Accounts</span>
        <span v-else class="text-xl font-bold text-green-600">M</span>
      </div>

      <!-- 菜单组件 -->
      <n-menu
          :collapsed="collapsed"
          :collapsed-width="64"
          :collapsed-icon-size="22"
          :options="menuOptions"
          :value="route.name as string" 
          @update:value="handleMenuUpdate" 
        />
    </n-layout-sider>

    <n-layout>
      <!-- 顶部 Header -->
      <n-layout-header bordered class="h-16 flex items-center px-6 justify-between">
        <!-- 左侧：标题 + 月份筛选器 -->
      <div class="flex items-center gap-4">
        <div class="text-lg font-medium">MyMoney</div>
        
        <!-- 月份选择器 -->
        <n-date-picker 
          v-model:value="appStore.currentMonth" 
          type="month" 
          clearable 
          class="w-40"
          size="small"
        />
      </div>
        
        <div class="flex gap-4 items-center">
          <!-- 新增：记一笔按钮 -->
          <n-button type="primary" @click="openAddModal">
            <template #icon>
              <n-icon><AddOutline /></n-icon>
            </template>
            记一笔
          </n-button>
          
          <span>用户</span>
        </div>
      </n-layout-header>

      <!-- 主要内容区：所有业务页面都在这里显示 -->
      <n-layout-content content-style="padding: 24px; background-color: #f5f7fa;">
        <router-view /> 
      </n-layout-content>
    </n-layout>
  </n-layout>

  <AddRecordModal ref="addRecordModalRef" />
</template>