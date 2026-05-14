const DEFAULT_IAM_LOGIN_URL = 'https://bpsuat.boe.com.cn/iam-login-fe/login'

export const IAM_CLIENT_ID = import.meta.env.VITE_IAM_CLIENT_ID || 'xxx-appid'
export const IAM_LOGIN_URL = import.meta.env.VITE_IAM_LOGIN_URL || DEFAULT_IAM_LOGIN_URL

export function getCurrentBusinessUrl() {
  return `${window.location.origin}${window.location.pathname}`
}

export function getIamCallbackUrl() {
  return `${window.location.origin}/iam/callback`
}

export function buildIamLoginUrl(redirectUri = getIamCallbackUrl()) {
  const url = new URL(IAM_LOGIN_URL)

  url.searchParams.set('client_id', IAM_CLIENT_ID)
  url.searchParams.set('redirect_uri', redirectUri)

  return url.toString()
}

export function redirectToIamLogin(redirectUri?: string) {
  window.location.replace(buildIamLoginUrl(redirectUri))
}
