<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { exchangeIamCode, getIamLoginInfo } from '@/api/auth'
import { getIamCallbackUrl, redirectToIamLogin } from '@/config/iam'
import { useUserStore } from '@/stores/user'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const isHandlingCallback = ref(false)

function resolveToken(data: Awaited<ReturnType<typeof exchangeIamCode>>) {
  return data.access_token || data.token
}

function resolveRedirect() {
  return typeof route.query.redirect === 'string' ? route.query.redirect : '/home'
}

async function handleIamCallback(code: string) {
  isHandlingCallback.value = true

  try {
    const tokenData = await exchangeIamCode(code, getIamCallbackUrl())
    const token = resolveToken(tokenData) || 'fake-token'

    if (!token) {
      throw new Error('未获取到登录 token')
    }

    userStore.setAuth({
      token,
      refreshToken: tokenData.refresh_token,
      tokenType: tokenData.token_type,
    })

    const userInfo = tokenData.userInfo || (await getIamLoginInfo())
    userStore.setUserInfo(userInfo)

    await router.replace(resolveRedirect())
  } catch (error) {
    userStore.logout()
    ElMessage.error(error instanceof Error ? error.message : '统一登录失败')
    redirectToIamLogin()
  } finally {
    isHandlingCallback.value = false
  }
}

onMounted(() => {
  const code = typeof route.query.code === 'string' ? route.query.code : ''
  debugger
  if (!code) {
    redirectToIamLogin()
    return
  }

  handleIamCallback(code)
})
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-slate-50 px-4">
    <el-result icon="info" title="正在完成统一登录" sub-title="请稍候">
      <template #extra>
        <el-button type="primary" loading>处理中</el-button>
      </template>
    </el-result>
  </div>
</template>
