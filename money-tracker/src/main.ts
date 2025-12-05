import { createApp } from 'vue'
import './style.css' // Tailwind 的样式
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia' // 1. 引入 createPinia

// const USE_CLOUD = false
// export const recordApi = USE_CLOUD ? new RemoteRecordApi() : new LocalRecordApi()

const app = createApp(App)
const pinia = createPinia() // 2. 创建 Pinia 实例

app.use(pinia) // 3. 挂载 Pinia (一定要在 app.mount 之前)
app.use(router)

app.mount('#app')