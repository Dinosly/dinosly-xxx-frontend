import { createI18n } from 'vue-i18n'
import zhCN from './locales/zh-CN'
import enUS from './locales/en-US'

// 获取浏览器语言或 localStorage 中保存的语言
const savedLocale = localStorage.getItem('locale') || 'zh-CN'

const i18n = createI18n({
  legacy: false,          // Composition API 模式
  locale: savedLocale,
  fallbackLocale: 'zh-CN',
  messages: {
    'zh-CN': zhCN,
    'en-US': enUS,
  },
})

// 切换语言的函数（可全局调用）
export async function setLocale(locale: 'zh-CN' | 'en-US') {
  i18n.global.locale.value = locale
  localStorage.setItem('locale', locale)
  // 同步 Element Plus 语言包
  const elementLocale = locale === 'zh-CN'
    ? (await import('element-plus/es/locale/lang/zh-cn')).default
    : (await import('element-plus/es/locale/lang/en')).default
  // 触发全局事件，由 App.vue 响应
  window.dispatchEvent(new CustomEvent('locale-change', { detail: { locale, elementLocale } }))
}

export default i18n
