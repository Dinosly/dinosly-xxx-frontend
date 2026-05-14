/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string
  readonly VITE_APP_TITLE: string
  readonly VITE_IAM_LOGIN_URL: string
  readonly VITE_IAM_CLIENT_ID: string
  readonly VITE_IAM_TOKEN_API: string
  readonly VITE_IAM_USER_INFO_API: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
