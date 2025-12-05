import type { GlobalThemeOverrides } from 'naive-ui'

// 1. 官方绿 (默认)
export const lightTheme: GlobalThemeOverrides = {
    common: {
        primaryColor: '#18a058',
        primaryColorHover: '#36ad6a',
        primaryColorPressed: '#0c7a43',
    },
    // 可以针对特定组件微调
    Card: { borderRadius: '12px' }
}

// 2. 少女粉 (示例)
export const pinkTheme: GlobalThemeOverrides = {
    common: {
        primaryColor: '#eb2f96',
        primaryColorHover: '#ffadd2',
        primaryColorPressed: '#c41d7f',
    }
}

// 3. 商务蓝
export const blueTheme: GlobalThemeOverrides = {
    common: {
        primaryColor: '#1890ff',
        primaryColorHover: '#40a9ff',
        primaryColorPressed: '#096dd9',
    }
}