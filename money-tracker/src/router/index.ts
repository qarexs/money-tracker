import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import Records from '../views/Records.vue'
import Accounts from '../views/Accounts.vue'
import Settings from '../views/Settings.vue'

// 路由表，类似于 Spring Controller 的 @GetMapping
const routes = [
    {
        path: '/',
        name: 'dashboard',
        component: Dashboard
    },
    {
        path: '/records',
        name: 'records',   // 对应菜单 key: records
        component: Records
    },
    {
        path: '/accounts',
        name: 'accounts',  // 对应菜单 key: accounts
        component: Accounts
    },
    {
        path: '/settings',
        name: 'settings',
        component: Settings
    }
]

const router = createRouter({
    history: createWebHistory(), // 使用 HTML5 History 模式 (去掉 URL 里的 #)
    routes
})

export default router