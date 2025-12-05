import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { lightTheme, pinkTheme, blueTheme } from '../config/themes'
import { darkTheme } from 'naive-ui' // Naive 自带的暗色模式

export const useThemeStore = defineStore('theme', () => {
    // 状态：当前主题名 ('light' | 'dark' | 'pink' | 'blue')
    const themeName = ref(localStorage.getItem('theme') || 'light')

    // 计算属性：返回给 NConfigProvider 的配置对象
    const themeOverrides = computed(() => {
        switch (themeName.value) {
            case 'pink': return pinkTheme
            case 'blue': return blueTheme
            default: return lightTheme
        }
    })

    // 计算属性：是否是暗黑模式 (Naive 的暗黑模式通过 theme 属性控制，而不是 overrides)
    const naiveTheme = computed(() => {
        return themeName.value === 'dark' ? darkTheme : null
    })

    // 动作：切换主题
    function setTheme(name: string) {
        themeName.value = name
        localStorage.setItem('theme', name) // 持久化
    }

    return { themeName, themeOverrides, naiveTheme, setTheme }
})