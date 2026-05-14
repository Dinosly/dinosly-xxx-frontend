import { createApp } from 'vue'
import ElementPlus from 'element-plus'

// 样式：Tailwind 走 PostCSS（.css）；Element 与自定义层在 index.scss
import '@/styles/tailwind.css'
import '@/styles/index.scss'

// 路由、国际化、状态管理
import router from '@/router'
import i18n from '@/i18n'
import pinia from '@/stores'

import App from './App.vue'

const app = createApp(App)
app.use(pinia)
app.use(router)
app.use(i18n)
app.use(ElementPlus)

app.mount('#app')
