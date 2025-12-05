<script setup lang="ts">
import { onMounted } from 'vue'
import { NConfigProvider, NMessageProvider, zhCN, dateZhCN } from 'naive-ui'
import MainLayout from './layout/MainLayout.vue'
import { InitDataService } from './services/initDataService' // 引入服务
import { useThemeStore } from './stores/themeStore'

const themeStore = useThemeStore()


// 生命周期钩子：组件挂载完成后执行
onMounted(async () => {
  try {
    // 执行数据库初始化
    await InitDataService.init()
    console.log('系统初始化完成')
  } catch (error) {
    console.error('系统初始化失败', error)
  }
})

</script>

<template>
  <!-- NConfigProvider 就像 Spring 的 ApplicationContext，提供全局样式和语言配置 -->
  <n-config-provider
      :locale="zhCN"
      :date-locale="dateZhCN"
      :theme="themeStore.naiveTheme"
      :theme-overrides="themeStore.themeOverrides"
  >
    <n-message-provider> <!-- 允许在子组件里弹出 Message 提示 -->
      
      <!-- 这里直接加载布局 -->
      <MainLayout />
      
    </n-message-provider>
  </n-config-provider>
</template>

<style>
/* 全局重置，类似于 body { margin: 0 } */
html, body, #app {
  width: 100vw;
  height: 100%;
  margin: 0;
  padding: 0;
}
</style>