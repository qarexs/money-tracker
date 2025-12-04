<!-- src/views/Dashboard.vue -->
<script setup lang="ts">
import { 
  NGrid, NGi, NCard, NStatistic, NIcon, NSpace, NTag ,NSpin
} from 'naive-ui'
import { 
  ArrowUpCircleOutline, 
  ArrowDownCircleOutline,
  WalletOutline,
  TrendingUpOutline
} from '@vicons/ionicons5'
import { ref, onMounted, watch } from 'vue'
import TransactionItem from '../components/TransactionItem.vue'
import { RecordService } from '../services/recordService'
import type { RecordVO } from '../models/types'
import { useAppStore } from '../stores/appStore'
import { useAccountStore } from '../stores/accountStore' // 引入账户 Store (用于显示净资产)
import PieChart from '../components/charts/PieChart.vue'



// 2. 初始化 Store
const appStore = useAppStore()
const accountStore = useAccountStore()

// 3. 定义响应式数据
const loading = ref(false)
const recentRecords = ref<RecordVO[]>([]) // 最近流水
const monthExpense = ref(0) // 本月支出
const monthIncome = ref(0)  // 本月收入
const netAssets = ref(0)    // 净资产 (这个通常不随月份变，是当前快照)

const categoryData = ref<{ value: number; name: string }[]>([]) // 2. 定义图表数据

// 4. 加载数据的核心函数
const loadDashboardData = async () => {
  loading.value = true
  try {
    // A. 获取当前月份范围
    const range = appStore.getMonthRange()
    
    // B. 查数据 (带时间筛选)
    const list = await RecordService.list(range)
    
    // C. 前端计算总收支 (Java Stream reduce 风格)
    monthExpense.value = list
      .filter(r => r.type === 'expense')
      .reduce((sum, r) => sum + r.amount, 0)
      
    monthIncome.value = list
      .filter(r => r.type === 'income')
      .reduce((sum, r) => sum + r.amount, 0)

    // === 新增：计算分类支出构成 ===
    // 1. 过滤出支出
    const expenses = list.filter(r => r.type === 'expense')
    
    // 2. 分组求和 (使用 Map)
    const groupMap = new Map<string, number>()
    expenses.forEach(item => {
      const current = groupMap.get(item.categoryName) || 0
      groupMap.set(item.categoryName, current + item.amount)
    })

    // 3. 转换成 ECharts 需要的格式 [{ value, name }]
    categoryData.value = Array.from(groupMap.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value) // 按金额降序排

    // D. 截取前 5 条展示在“最近几笔”
    recentRecords.value = list.slice(0, 5)

    // E. 顺便刷新一下最新的账户余额 (确保净资产是最新的)
    await accountStore.fetchAccounts()
    netAssets.value = accountStore.totalBalance

  } finally {
    loading.value = false
  }
}

// 5. 监听月份变化 -> 自动刷新
watch(() => appStore.currentMonth, () => {
  loadDashboardData()
})

// 6. 初始化
onMounted(() => {
  loadDashboardData()
})
</script>

<template>
  <div class="dashboard-container">
    
    <!-- 1. 顶部四个核心指标卡片 -->
   <!-- 加载状态包裹 -->
    <n-spin :show="loading">
      
      <!-- 1. 顶部四个核心指标卡片 -->
      <n-grid x-gap="12" y-gap="12" cols="1 400:2 600:4">
        
        <!-- 卡片 1: 本月支出 (动态绑定) -->
        <n-gi>
          <n-card bordered :content-style="{ padding: '10px' }">
            <n-statistic label="本月支出">
              <template #prefix>
                <n-icon color="red"><ArrowDownCircleOutline /></n-icon>
              </template>
              <template #suffix>元</template>
              <!-- 变量绑定 -->
              {{ monthExpense.toFixed(2) }}
            </n-statistic>
          </n-card>
        </n-gi>

        <!-- 卡片 2: 本月收入 (动态绑定) -->
        <n-gi>
          <n-card bordered :content-style="{ padding: '10px' }">
            <n-statistic label="本月收入">
              <template #prefix>
                <n-icon color="green"><ArrowUpCircleOutline /></n-icon>
              </template>
              <template #suffix>元</template>
              <!-- 变量绑定 -->
              {{ monthIncome.toFixed(2) }}
            </n-statistic>
          </n-card>
        </n-gi>

        <!-- 卡片 3: 净资产 (来自 AccountStore) -->
        <n-gi>
          <n-card bordered :content-style="{ padding: '10px' }">
            <n-statistic label="净资产">
              <template #prefix>
                <n-icon color="blue"><WalletOutline /></n-icon>
              </template>
              <template #suffix>元</template>
              <!-- 变量绑定 -->
              {{ netAssets.toFixed(2) }}
            </n-statistic>
          </n-card>
        </n-gi>

        <!-- 卡片 4: 月度结余 (收入 - 支出) -->
        <!-- 我们先把"预算"改成"月度结余"，因为还没做预算功能 -->
        <n-gi>
          <n-card bordered :content-style="{ padding: '10px' }">
            <n-statistic label="月度结余">
              <template #prefix>
                <n-icon color="orange"><TrendingUpOutline /></n-icon>
              </template>
              <!-- 计算属性：收入 - 支出 -->
              {{ (monthIncome - monthExpense).toFixed(2) }}
            </n-statistic>
          </n-card>
        </n-gi>
      </n-grid>

      <!-- 2. 中间区域 -->
      <n-grid x-gap="12" y-gap="12" cols="1 800:3" class="mt-4">
        
        <!-- 左侧图表区域 -->
<n-gi span="2">
  <n-card title="本月消费构成" class="h-full">
    
    <!-- 1. 有数据时显示图表 -->
    <PieChart 
      v-if="categoryData.length > 0" 
      :data="categoryData" 
    />
    
    <!-- 2. 没数据时显示空状态 -->
    <div v-else class="h-64 flex items-center justify-center text-gray-400 bg-gray-50 rounded">
      本月暂无支出，快去记一笔吧
    </div>

  </n-card>
</n-gi>

        <!-- 右侧列表 (动态绑定) -->
        <n-gi span="1">
          <n-card title="最近几笔" class="h-full" :content-style="{ padding: '10px' }">
            <n-space vertical v-if="recentRecords.length > 0">
              <!-- 复用组件，并监听删除事件刷新 -->
              <TransactionItem 
                v-for="record in recentRecords" 
                :key="record.id" 
                :record="record" 
                @delete-success="loadDashboardData"
              />
            </n-space>
            <div v-else class="text-gray-400 text-center py-4">本月暂无记录</div>
          </n-card>
        </n-gi>
      </n-grid>

    </n-spin>


  </div>
</template>