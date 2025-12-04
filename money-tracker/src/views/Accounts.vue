<!-- src/views/Accounts.vue -->
<script setup lang="ts">
import { onMounted } from 'vue'
import { NGrid, NGi, NCard, NStatistic, NIcon, NButton, NEmpty } from 'naive-ui'
import { 
  WalletOutline, 
  CardOutline, 
  LogoWechat, 
  LogoAlipay,
  AddOutline 
} from '@vicons/ionicons5'
import { useAccountStore } from '../stores/accountStore' // 引入 Store

// 1. 获取 Store 实例
const accountStore = useAccountStore()

// 2. 页面加载时，调用 Store 的方法去查库
onMounted(() => {
  accountStore.fetchAccounts()
})

// 3. 辅助函数：根据账户类型返回对应的图标
// 类似于 Java Enum 的 switch 模式
function getIcon(type: string) {
  switch (type) {
    case 'cash': return WalletOutline
    case 'bank': return CardOutline
    case 'credit': return CardOutline
    // 注意：Ionicons 实际上没有专门的微信/支付宝图标，这里暂时用类似的代替，或者以后引入 font-awesome
    case 'digital': return LogoWechat 
    default: return WalletOutline
  }
}
</script>

<template>
  <div class="accounts-page">
    
    <!-- 头部区域：标题 +哪怕是Java开发也想点的“添加按钮” -->
    <div class="flex justify-between items-center mb-4">
      <h2 class="text-2xl font-bold">我的资产</h2>
      <n-button type="primary" circle>
        <template #icon>
          <n-icon><AddOutline /></n-icon>
        </template>
      </n-button>
    </div>

    <!-- 核心区域：资产列表 -->
    <!-- 使用 v-if 判断：如果有数据就显示 Grid，没数据就显示 Empty -->
    <div v-if="accountStore.accounts.length > 0">
      
      <!-- 响应式栅格：手机1列，平板2列，电脑3列 -->
      <n-grid x-gap="12" y-gap="12" cols="1 600:2 900:3">
        
        <!-- v-for 循环：就像 JSP 的 <c:forEach> -->
        <n-gi v-for="account in accountStore.accounts" :key="account.id">
          
          <!-- 卡片组件 -->
          <n-card hoverable class="cursor-pointer">
            <div class="flex items-center justify-between">
              
              <!-- 左侧：图标 + 名字 -->
              <div class="flex items-center gap-3">
                <!-- 动态背景色：根据数据库里的 color 字段 -->
                <div 
                  class="w-10 h-10 rounded-full flex items-center justify-center text-white"
                  :style="{ backgroundColor: account.color }"
                >
                  <n-icon size="20" :component="getIcon(account.type)" />
                </div>
                <div>
                  <div class="font-bold text-base">{{ account.name }}</div>
                  <div class="text-xs text-gray-400">
                    {{ account.type === 'credit' ? '信用账户' : '储蓄账户' }}
                  </div>
                </div>
              </div>

              <!-- 右侧：金额 -->
              <div class="text-right">
                <div class="text-lg font-mono font-bold">
                  {{ account.balance.toFixed(2) }}
                </div>
              </div>
            </div>
          </n-card>

        </n-gi>
      </n-grid>

      <!-- 底部统计 -->
      <div class="mt-8 p-4 bg-green-50 rounded-lg border border-green-100">
        <n-statistic label="总资产估值">
          <template #prefix>¥</template>
          {{ accountStore.totalBalance.toFixed(2) }}
        </n-statistic>
      </div>

    </div>

    <!-- 空状态处理 -->
    <n-empty v-else description="还没有账户，快去初始化吧" class="mt-20"></n-empty>

  </div>
</template>