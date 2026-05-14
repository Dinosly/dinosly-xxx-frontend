import { defineStore } from 'pinia'

interface UserState {
  token: string | null
  refreshToken: string | null
  tokenType: string
  userInfo: Record<string, any> | null
}

export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    token: null,
    refreshToken: null,
    tokenType: 'Bearer',
    userInfo: null,
  }),
  actions: {
    setToken(token: string) {
      this.token = token
    },
    setAuth(payload: { token: string; refreshToken?: string; tokenType?: string }) {
      this.token = payload.token
      this.refreshToken = payload.refreshToken || null
      this.tokenType = payload.tokenType || 'Bearer'
    },
    setUserInfo(info: UserState['userInfo']) {
      this.userInfo = info
    },
    logout() {
      this.token = null
      this.refreshToken = null
      this.tokenType = 'Bearer'
      this.userInfo = null
    },
  },
  persist: {
    key: 'user-store',
    storage: localStorage,
    pick: ['token', 'refreshToken', 'tokenType', 'userInfo'],
  },
})
