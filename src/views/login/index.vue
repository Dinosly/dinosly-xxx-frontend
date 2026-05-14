<script setup lang="ts">
import { buildIamLoginUrl, redirectToIamLogin } from '@/config/iam'
import { useUserStore } from '@/stores/user'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const redirect = computed(() => {
  return typeof route.query.redirect === 'string' ? route.query.redirect : '/home'
})
const loginUrl = computed(() => buildIamLoginUrl())

onMounted(() => {
  if (userStore.token) {
    router.replace(redirect.value)
    return
  }

  redirectToIamLogin()
})
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-slate-50 px-4">
    <el-result
      icon="info"
      title="正在跳转统一登录"
      sub-title="如果浏览器没有自动跳转，请点击下方按钮"
    >
      <template #extra>
        <el-button type="primary" @click="redirectToIamLogin()">前往统一登录</el-button>
        <el-link class="ml-4" type="primary" :href="loginUrl">打开登录页面</el-link>
      </template>
    </el-result>
  </div>
</template>
