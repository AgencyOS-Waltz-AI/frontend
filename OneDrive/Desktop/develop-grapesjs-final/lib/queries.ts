'use server'

import prisma from '@/prisma/prisma-client'
import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { UpsertLandingPage } from '@/types/projectTypes'
import { Prisma } from '@prisma/client'
import { v4 } from 'uuid'

export const saveActivityLogsNotification = async ({
  agencyId,
  description,
  subaccountId
}: {
  agencyId?: string
  description: string
  subaccountId?: string
}) => {
  const supabase = createClient()

  // Get the authenticated user from Supabase
  const {
    data: { user: authUser },
    error
  } = await supabase.auth.getUser()

  if (error) {
    console.log('Error fetching user:', error.message)
    return
  }

  let userData
  if (!authUser) {
    // If the user is not authenticated, try to find a user by subaccount
    const response = await prisma.user.findFirst({
      where: {
        Agency: {
          SubAccount: {
            some: { id: subaccountId }
          }
        }
      }
    })
    if (response) {
      userData = response
    }
  } else {
    // If the user is authenticated, find them in the Prisma database by email
    userData = await prisma.user.findUnique({
      where: { email: authUser.email }
    })
  }

  if (!userData) {
    console.log('Could not find a user')
    return
  }

  let foundAgencyId = agencyId
  if (!foundAgencyId) {
    if (!subaccountId) {
      throw new Error(
        'You need to provide atleast an agency Id or subaccount Id'
      )
    }
    const response = await prisma.subAccount.findUnique({
      where: { id: subaccountId }
    })
    if (response) foundAgencyId = response.agencyId
  }
  // Create the notification, either connecting to the subaccount or just the agency
  if (subaccountId) {
    await prisma.notification.create({
      data: {
        notification: `${userData.firstName} ${userData.lastName} | ${description}`,
        User: {
          connect: {
            userId: userData.userId
          }
        },
        Agency: {
          connect: {
            id: foundAgencyId
          }
        },
        SubAccount: {
          connect: { id: subaccountId }
        }
      }
    })
  } else {
    await prisma.notification.create({
      data: {
        notification: `${userData.firstName} ${userData.lastName} | ${description}`,
        User: {
          connect: {
            userId: userData.userId
          }
        },
        Agency: {
          connect: {
            id: foundAgencyId
          }
        }
      }
    })
  }
}

export const upsertContact = async (
  contact: Prisma.ContactUncheckedCreateInput
) => {
  const response = await prisma.contact.upsert({
    where: { id: contact.id || v4() },
    update: contact,
    create: contact
  })
  return response
}

export const upsertLandingPage = async (
  subaccountId: string,
  landingPage: UpsertLandingPage,
  landingId: string
) => {
  if (!subaccountId || !landingId) return
  const response = await prisma.landingPage.upsert({
    where: { landingPageId: landingPage.landingPageId || '' },
    update: { ...landingPage },
    create: {
      ...landingPage,
      content: landingPage.content
        ? landingPage.content
        : JSON.stringify([
            {
              content: [],
              id: '__body',
              name: 'Body',
              styles: { backgroundColor: 'white' },
              type: '__body'
            }
          ]),
      landingId
    }
  })

  revalidatePath(`/subaccount/${subaccountId}/landings/${landingId}`, 'page')
  return response
}

export const getLandingPageDetails = async (landingPageId: string) => {
  const response = await prisma.landingPage.findUnique({
    where: {
      landingPageId: landingPageId
    }
  })

  return response
}

export const getLanding = async (landingId: string) => {
  const landing = await prisma.landing.findUnique({
    where: { id: landingId },
    include: {
      LandingPages: {
        orderBy: {
          order: 'asc'
        }
      }
    }
  })

  return landing
}

export const getMedia = async (subaccountId: string) => {
  const mediafiles = await prisma.subAccount.findUnique({
    where: {
      id: subaccountId
    },
    include: { Asset: true }
  })
  return mediafiles
}
