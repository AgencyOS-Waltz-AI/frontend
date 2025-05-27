'use client'

import { AgencyUser, Permissions, User } from '@prisma/client'
import { Session } from '@supabase/supabase-js'

interface IgetAgencyUserResponse {
  success: boolean
  agencyUserId: {
    id: string
    userId: string
    agencyId: string
  }
  error: string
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
  if (!userObject) return null

  return userObject.userInfo.session.access_token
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

export const getAgencyUserData = (): AgencyUser | null => {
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
