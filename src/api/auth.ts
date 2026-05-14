import request from '@/utils/request'

export interface IamTokenResponse {
  access_token?: string
  refresh_token?: string
  token_type?: string
  expires_in?: number
  token?: string
  userInfo?: IamUserInfo
}

export interface IamUserInfo {
  id?: string
  name?: string
  avatar?: string
  tenant?: {
    id: string
    name: string
  }
  userCode?: string
  loginName?: string
  mobile?: string | null
  mainDeptPath?: string
  adminTypes?: string[]
  tenantId?: string
}

export function exchangeIamCode(code: string, redirectUri: string) {
  return request.post<unknown, IamTokenResponse>(import.meta.env.VITE_IAM_TOKEN_API, {
    code,
    redirectUri,
    grant_type: 'authorization_code',
  })
}

export function getIamLoginInfo() {
  return request.get<unknown, IamUserInfo>(import.meta.env.VITE_IAM_USER_INFO_API)
}
