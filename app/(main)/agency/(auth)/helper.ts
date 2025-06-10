'use client'

import {
  AgencyUser,
  Permissions,
  User,
  Agency,
  CreditWallet
} from '@prisma/client'
import { Session } from '@supabase/supabase-js'
import axios, { AxiosInstance } from 'axios'

interface IgetAgencyUserResponse {
  success: boolean
  agencyUserId: {
    id: string
    userId: string
    agencyId: string
  }
  error: string
}
export interface InviteUserData {
  subaccountId: string
  landingId: string
}
interface IgetUserObjectResponse {
  agencyIds: string[]
  agencyUser: AgencyUser & { Permissions: Array<Permissions> }
  landingId: string | null
  userInfo: {
    session: Session
    user: User
  }
}

export interface AgencyUserType extends AgencyUser {
  agency?: Agency & {
    creditWallet: CreditWallet
  }
}

export const getUserObject = (): IgetUserObjectResponse | null => {
  if (typeof window === 'undefined' || !window.localStorage) {
    return null // localStorage not available (e.g., SSR)
  }
  const user = localStorage.getItem('user')
  if (!user) return null

  const parsedUser = JSON.parse(user)
  return parsedUser
}

export const removeUserObject = () => {
  localStorage.removeItem('user')
}

export const getUserAccessToken = () => {
  const userObject = getUserObject()
  if (!userObject || !userObject.userInfo || !userObject.userInfo.session) {
    return null
  }

  return userObject.userInfo.session.access_token
}

export const setUserAccessToken = (
  newAccessToken: string,
  refreshToken: string
) => {
  const userObject = getUserObject()
  if (!userObject) return

  userObject.userInfo.session.access_token = newAccessToken
  userObject.userInfo.session.refresh_token = refreshToken

  localStorage.setItem('user', JSON.stringify(userObject))
}

export const getUserSession = () => {
  const userObject = getUserObject()
  if (!userObject) return null

  return userObject.userInfo.session
}

export const getUserData = (): User | null => {
  if (typeof window === 'undefined' || !window.localStorage) {
    return null // localStorage not available (e.g., SSR)
  }
  const user = localStorage.getItem('user')
  if (!user) return null

  const parsedUser = JSON.parse(user)
  return parsedUser.userInfo.user
}

export const getUserProviderIdentities = () => {
  const userObj = getUserObject()
  return userObj?.userInfo.session.user.identities
}

export const getAgencyUserData = (): AgencyUserType | null => {
  const userObj = getUserObject()
  if (!userObj) return null

  return userObj.agencyUser
}

export const removeUser = () => {
  localStorage.removeItem('user')
}

export const getAgencyUser = (): IgetAgencyUserResponse | null => {
  const user = getUserData()
  const agencyUser = getAgencyUserData()
  // returning this data to maintain previous logic
  return {
    success: true,
    agencyUserId: {
      id: agencyUser?.id ? agencyUser?.id : '',
      userId: user?.userId ? user?.userId : '',
      agencyId: agencyUser?.agencyId ? agencyUser?.agencyId : ''
    },
    error: ''
  }
}

export const updateAvatar = (url: string) => {
  const storedData = localStorage.getItem('user')
  if (!storedData) return

  try {
    const parsedData = JSON.parse(storedData)
    if (parsedData?.userInfo?.user) {
      parsedData.userInfo.user.avatarUrl = url
      localStorage.setItem('user', JSON.stringify(parsedData))
    }
  } catch (error) {
    console.error('Failed to update avatar URL:', error)
  }
}

export const updateSubscriptionStatus = (subscriptionStatus: string) => {
  const storedData = localStorage.getItem('user')
  if (!storedData) return

  try {
    const parsedData = JSON.parse(storedData)

    if (parsedData?.userInfo?.user) {
      parsedData.userInfo.user.subscriptionStatus = subscriptionStatus

      localStorage.setItem('user', JSON.stringify(parsedData))
    }
  } catch (error) {
    console.error('Failed to update user data:', error)
  }
}

export const attachTokenRefreshInterceptor = (client: AxiosInstance) => {
  let isRefreshing = false
  let failedQueue: {
    resolve: (value?: unknown) => void
    reject: (error: unknown) => void
  }[] = []

  const processQueue = (error: unknown, token: string | null = null) => {
    failedQueue.forEach(prom => {
      if (token) {
        prom.resolve(token)
      } else {
        prom.reject(error)
      }
    })
    failedQueue = []
  }

  client.interceptors.response.use(
    res => res,
    async error => {
      const originalRequest = error.config

      if (error.response?.status === 403 && !originalRequest._retry) {
        originalRequest._retry = true

        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            failedQueue.push({ resolve, reject })
          })
            .then(token => {
              originalRequest.headers.Authorization = `Bearer ${token}`
              return client(originalRequest)
            })
            .catch(err => Promise.reject(err))
        }

        isRefreshing = true
        try {
          const response = await axios.post(
            `${process.env.NEXT_PUBLIC_MATOMO_API_URL}/auth/refresh`,
            null,
            { withCredentials: true }
          )

          if (response?.data?.success) {
            const { access_token, refresh_token } = response.data.data.session
            setUserAccessToken(access_token, refresh_token)
            processQueue(null, access_token)

            originalRequest.headers.Authorization = `Bearer ${access_token}`
            return client(originalRequest)
          }
        } catch (refreshError) {
          processQueue(refreshError, null)
          window.location.href = '/agency/signin'
          return Promise.reject(refreshError)
        } finally {
          isRefreshing = false
        }
      }
      return Promise.reject(error)
    }
  )
}
