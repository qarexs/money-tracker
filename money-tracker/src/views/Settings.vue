<!-- src/views/Settings.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import { NTabs, NTabPane } from 'naive-ui'
// 引入各个子模块组件
import DataBackupSettings from '../components/settings/DataBackupSettings.vue' // 原来的备份逻辑拆出去
import CategorySettings from '../components/settings/CategorySettings.vue' // 新建
import AccountSettings from '../components/settings/AccountSettings.vue' // 新建
</script>

<template>
  <div class="settings-page max-w-4xl mx-auto">
    <h2 class="text-2xl font-bold mb-6">系统设置</h2>

    <n-tabs type="line" animated>
      <n-tab-pane name="category" tab="分类管理">
        <CategorySettings />
      </n-tab-pane>
      <n-tab-pane name="account" tab="账户管理">
        <AccountSettings />
      </n-tab-pane>
      <n-tab-pane name="data" tab="数据备份">
        <DataBackupSettings />
      </n-tab-pane>
    </n-tabs>
  </div>
</template>