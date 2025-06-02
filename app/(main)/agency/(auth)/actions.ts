'use server'

import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import prisma from '@/prisma/prisma-client'
import { Provider } from '@supabase/supabase-js'
import {
  DEFAULT_SUBACCOUNT_ID,
  DEFAULT_LANDING_ID
} from '@/utils/constants'


export async function emailLoginTemp(email: string, password: string) {
  const supabase = createClient()

  const data = {
    email: email,
    password: password
  }

  const { error } = await supabase.auth.signInWithPassword(data)
  if (error) {
    return { success: false, error: error.message }
  }

  const user = await prisma.user.findUnique({
    where: { email },
    select: {
      Agency: {
        select: { SubAccount: true }
      }
    }
  })

  const subAccount = user?.Agency?.SubAccount
  return subAccount
}

interface UserSession {
  user?: {
    email: string
  }
}

export async function signInWithPlatform(platform: Provider) {
  const supabase = createClient()
  const { data, error } = (await supabase.auth.signInWithOAuth({
    provider: platform,
    options: {
      redirectTo: process.env.NEXT_PUBLIC_REDIRECT_URL
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  })) as { data?: { session?: UserSession; url?: string }; error?: any } // Updated typecast here

  if (error) {
    console.error(error)
    return
  }

  if (data && data.session?.user) {
    // Now TypeScript knows `user` is possibly there
    const email = data.session.user.email
    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        AgencyUser: {
          include: {
            Permissions: true
          }
        }
      }
    })

    let subaccountId = DEFAULT_SUBACCOUNT_ID
    let landingId = DEFAULT_LANDING_ID

    // Safely check if user, AgencyUser, and Permissions exist and have data
    if (
      user &&
      user.AgencyUser &&
      user.AgencyUser.Permissions &&
      user.AgencyUser.Permissions.length > 0
    ) {
      subaccountId = user.AgencyUser.Permissions[0].subAccountId
      const landing = await prisma.landing.findFirst({
        where: { subAccountId: subaccountId }
      })
      if (landing) {
        landingId = landing.id
      }
    }

    const redirectUrl = `/subaccount/${subaccountId}/landings/${landingId}/landings`
    redirect(redirectUrl)
  } else if (data?.url) {
    redirect(data.url) // Now TypeScript recognizes `url`
  }
}

export async function getUser(email: string) {
  const supabase = createClient()

  try {
    const {
      data: { user: authUser }
    } = await supabase.auth.getUser()

    if (!authUser) {
      return { success: false, message: 'Not authenticated' }
    }

    const user = await prisma.user.findUnique({
      where: { email }
    })

    if (!user) {
      return { success: false, message: 'User not found' }
    }

    return { success: true, data: user }
  } catch (error) {
    console.error('Error fetching user:', error)
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Failed to fetch user'
    }
  }
}
