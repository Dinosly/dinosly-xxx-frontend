import axios, { AxiosInstance, AxiosResponse } from 'axios'
import { redirectToIamLogin } from '@/config/iam'
import { useUserStore } from '@/stores/user'

const service: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 15000,
})

// 请求拦截器
service.interceptors.request.use(
  (config) => {
    const userStore = useUserStore()
    if (userStore.token) {
      config.headers.Authorization = `${userStore.tokenType} ${userStore.token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// 响应拦截器
service.interceptors.response.use(
  (response: AxiosResponse) => {
    if (response.data.code !== 0) {
      // 统一错误处理（可调用 Element Plus 消息提示）
      console.error(response.data.message)
      return Promise.reject(new Error(response.data.message))
    }
    return response.data
  },
  (error) => {
    if (error.response?.status === 401) {
      const userStore = useUserStore()
      userStore.logout()
      redirectToIamLogin()
    }
    return Promise.reject(error)
  }
)

export default service
