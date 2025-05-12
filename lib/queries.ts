'use server'

import prisma from '@/prisma/prisma-client'
import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { LoginProviders, UpsertLandingPage } from '@/types/projectTypes'
import { Page, Prisma, Product, StripeMode, LandingPage } from '@prisma/client'
import { v4 } from 'uuid'
import {
  // createHeatMap,
  // getMatomoSite,
  motomoCreateSite,
  ResponseGetCountriesIframe,
  ResponseGetHeatMap
} from './services'
import { AuthError, UserIdentity } from '@supabase/supabase-js'
import axios from 'axios'
import { getHeatMap, getRegionalMapCountriesIframe } from './client-services'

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
    // console.log('Error fetching user:', error.message)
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
    // console.log('Could not find a user')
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

  // First, we need to get the AgencyUser record
  const agencyUser = await prisma.agencyUser.findFirst({
    where: {
      userId: userData.userId,
      agencyId: foundAgencyId
    }
  })

  if (!agencyUser) {
    throw new Error('Agency user not found')
  }

  // Then modify the notification create operations
  if (subaccountId) {
    await prisma.notification.create({
      data: {
        notification: `${userData.firstName} ${userData.lastName} | ${description}`,
        Agency: {
          connect: {
            id: foundAgencyId
          }
        },
        SubAccount: {
          connect: { id: subaccountId }
        },
        AgencyUser: {
          connect: {
            userId: userData.userId
          }
        }
      }
    })
  } else {
    await prisma.notification.create({
      data: {
        notification: `${userData.firstName} ${userData.lastName} | ${description}`,
        Agency: {
          connect: {
            id: foundAgencyId
          }
        },
        AgencyUser: {
          connect: {
            userId: userData.userId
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

  // Ensure required fields are present
  if (!landingPage.siteId) {
    throw new Error('siteId is required')
  }

  const baseData = {
    name: landingPage.name || 'Untitled',
    url: landingPage.url || '',
    order: landingPage.order,
    previewImage: landingPage.previewImage,
    visits: landingPage.visits || 0,
    utmParams: landingPage.utmParams,
    siteId: landingPage.siteId,
    landingId
  }

  // Create or update the landing page
  const response = await prisma.landingPage.upsert({
    where: { landingPageId: landingPage.landingPageId || '' },
    update: baseData,
    create: {
      ...baseData,
      landingPageId: landingPage.landingPageId || v4(),
      // Create default page with content
      Page: {
        create: {
          pageName: 'index.html',
          pageDescription: 'Main page',
          status: true,
          contentJson: JSON.stringify([
            {
              content: [],
              id: '__body',
              name: 'Body',
              styles: { backgroundColor: 'white' },
              type: '__body'
            }
          ]),
          conversionGoal: 0,
          aiContentJson: {},
          aiEnhanced: false,
          siteHsrId: -1,
          tagName: 'index.html Page'
        }
      }
    }
  })

  revalidatePath(`/subaccount/${subaccountId}/landings/${landingId}`, 'page')
  return response
}

export const getLandingPageDetails = async (landingPageId: string) => {
  const response = await prisma.landingPage.findUnique({
    where: {
      landingPageId: landingPageId
    },
    include: {
      Page: {
        where: {
          pageName: 'index.html'
        },
        select: {
          contentJson: true,
          aiContentJson: true,
          aiEnhanced: true,
          siteHsrId: true,
          tagName: true
        }
      },
      Landing: {
        select: {
          agencyUserId: true,
          AgencyUser: {
            select: {
              user: {
                select: {
                  email: true
                }
              }
            }
          }
        }
      }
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

export const getLandingOfUser = async (subaccountId: string) => {
  const landing = await prisma.landing.findFirst({
    where: { subAccountId: subaccountId }
  })

  return landing
}

export const getMedia = async (agencyId: string) => {
  try {
    // Get all assets related to the agency through its agency users
    // First, find all agency users for this agency
    const agencyUsers = await prisma.agencyUser.findMany({
      where: {
        agencyId: agencyId
      }
    })

    if (!agencyUsers || agencyUsers.length === 0) {
      return []
    }

    // Get the IDs of all agency users
    const agencyUserIds = agencyUsers.map(user => user.id)

    if (agencyUserIds.length === 0) {
      return []
    }

    try {
      // Fetch all assets belonging to these agency users
      // Using a raw query to avoid TypeScript errors with field names
      const assets = await prisma.$queryRaw`
        SELECT * FROM "Asset" 
        WHERE "agencyUserId" IN (${Prisma.join(agencyUserIds)})
        AND "deletedAt" IS NULL
        ORDER BY "createdAt" DESC
      `

      return assets
    } catch (queryError) {
      console.error('Error executing raw query:', queryError)

      // Fallback: If raw query fails, return an empty array
      // In a production environment, you might want to implement a more robust fallback
      return []
    }
  } catch (error) {
    console.error('Error fetching media files:', error)
    return []
  }
}

export const createLanding = async (
  newLanding: Prisma.LandingCreateWithoutLandingPagesInput,
  email: string
) => {
  // Get user ID from email
  const user = await prisma.user.findUnique({
    where: { email },
    select: { userId: true }
  })

  if (!user) throw new Error('User not found')

  // Use proper Prisma create input type
  return prisma.landing.create({
    data: {
      ...newLanding,
      AgencyUser: {
        connect: {
          userId: user.userId
        }
      }
    },
    include: {
      AgencyUser: {
        select: {
          user: {
            select: {
              email: true,
              userId: true
            }
          }
        }
      }
    }
  })
}

export const getSubscriptionPlans = async () => {
  try {
    // const supabase = createClient()

    // const {
    //   data: { user },
    //   error: authError
    // } = await supabase.auth.getUser()

    // if (authError || !user || !user.email) {
    //   return null
    // }

    const allPlans = await prisma.plan.findMany()

    if (!allPlans || allPlans.length === 0) {
      return null
    }

    // we have to parse prices because next js doesn't support Decimal type
    return allPlans.map(plan => ({
      id: plan.id,
      name: plan.name,
      features: plan.features,
      basePrice: plan.basePrice,
      stripeProductId: plan.stripeProductId,
      active: plan.active,
      annualCost: plan.annualCost ? plan.annualCost.toString() : null,
      monthlyCost: plan.monthlyCost ? plan.monthlyCost.toString() : null,
      description: plan.description ?? '',
      createdAt: plan.createdAt ?? null,
      updatedAt: plan.updatedAt ?? null
    }))
  } catch (error) {
    // console.log('Getting user personal info error:', error)
    throw new Error('Getting user personal info error:', error as Error)
  }
}

export const getUserPersonalInfo = async () => {
  try {
    const supabase = createClient()
    const {
      data: { user }
    } = await supabase.auth.getUser()
    if (!user) {
      return null
    }

    const currentUser = await prisma.user.findUnique({
      where: { email: user.email }
    })

    return currentUser
  } catch (error) {
    //console.log('Getting user personal info error:', error)
    throw new Error('Getting user personal info error:', error as Error)
  }
}

export const updateUserPersonalInfo = async (
  firstName: string,
  lastName: string,
  avatarUrl: string | null = null
) => {
  const supabase = createClient()
  const {
    data: { user }
  } = await supabase.auth.getUser()

  if (!user) {
    return { success: false, error: 'User not authenticated' }
  }

  const updatedUser = await prisma.user.update({
    where: { email: user.email },
    data: {
      firstName,
      lastName,
      avatarUrl
    }
  })

  if (!updatedUser) {
    return { success: false, error: 'Something went wrong' }
  }

  return { success: true, error: '' }
}

export const updateCompanyProfileInfo = async (
  companyName: string,
  industry: string,
  employees: string
) => {
  const supabase = createClient()
  const {
    data: { user }
  } = await supabase.auth.getUser()

  if (!user) {
    return { success: false, error: 'User not authenticated' }
  }

  const updatedUser = await prisma.user.update({
    where: { email: user.email },
    data: {
      companyName,
      industry,
      numOfEmployees: employees
    }
  })

  if (!updatedUser) {
    return { success: false, error: 'Something went wrong' }
  }

  return { success: true, error: '' }
}

// export const getUserProviderIdentities = async (): Promise<{
//   identitiesData: UserIdentity[] | null
//   error: AuthError | null
// }> => {
//   const supabase = createClient()
//   const {
//     data: { user }
//   } = await supabase.auth.getUser()

//   if (!user) {
//     throw new Error('User not authenticated')
//   }

//   const { data, error } = await supabase.auth.getUserIdentities()

//   const identitiesData = data?.identities || null

//   return { identitiesData, error }
// }

export const linkUserProvider = async (provider: LoginProviders) => {
  const supabase = createClient()
  const {
    data: { user }
  } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('User not authenticated')
  }

  const redirectUrl = `auth/callback/link-identity`

  const { data, error } = await supabase.auth.linkIdentity({
    provider,
    options: {
      redirectTo: `${process.env.NEXT_PUBLIC_DOMAIN}${redirectUrl}`
    }
  })

  return { data, error }
}

export const unlinkUserProvider = async (identity: UserIdentity) => {
  const supabase = createClient()
  const {
    data: { user }
  } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('User not authenticated')
  }

  const { data: unlinkData, error: unlinkError } =
    await supabase.auth.unlinkIdentity(identity)

  return { unlinkData, unlinkError }
}

export const updateEmail = async (
  newEmail: string,
  currentPassword: string
) => {
  const supabase = createClient()
  const redirectUrl = 'auth/callback/update-email'

  const {
    data: { user },
    error: authError
  } = await supabase.auth.getUser()

  if (authError || !user || !user.email) {
    return { success: false, error: 'User not authenticated' }
  }

  const { error: signInError } = await supabase.auth.signInWithPassword({
    email: user.email,
    password: currentPassword
  })

  if (signInError) {
    return { success: false, error: 'Invalid password' }
  }

  const { error: updateError } = await supabase.auth.updateUser(
    {
      email: newEmail
    },
    { emailRedirectTo: `${process.env.NEXT_PUBLIC_DOMAIN}${redirectUrl}` }
  )

  if (updateError) {
    return { success: false, error: updateError.message }
  }

  return { success: true, error: '' }
}

export const updatePassword = async (
  currentPassword: string,
  newPassword: string
) => {
  const supabase = createClient()

  const {
    data: { user },
    error: authError
  } = await supabase.auth.getUser()

  if (authError || !user || !user.email) {
    return { success: false, error: 'User not authenticated' }
  }

  const { error: signInError } = await supabase.auth.signInWithPassword({
    email: user.email,
    password: currentPassword
  })

  if (signInError) {
    return { success: false, error: 'Invalid current password' }
  }

  const { error: updateError } = await supabase.auth.updateUser({
    password: newPassword
  })

  if (updateError) {
    return { success: false, error: updateError.message }
  }

  return { success: true, error: '' }
}

type ExtendedLandingPage = Prisma.LandingPageGetPayload<{
  include: {
    Page: true
  }
}> & { email: string; subAccountId: string }

export const getAllLandings = async (
  email: string,
  isRequiredPagination?: boolean,
  page: number = 1,
  pageSize: number = 5,
  searchTitle?: string
): Promise<{ landings: ExtendedLandingPage[]; totalCount?: number }> => {
  try {
    const skip = isRequiredPagination ? (page - 1) * pageSize : undefined
    const take = isRequiredPagination ? pageSize : undefined

    const userLandings = await prisma.user.findUnique({
      where: { email },
      select: {
        email: true,
        AgencyUser: {
          include: {
            Landing: {
              include: {
                SubAccount: true, // Include SubAccount details from Landing
                LandingPages: {
                  where: searchTitle
                    ? {
                        name: {
                          contains: searchTitle, // Filter landing pages by name
                          mode: 'insensitive' // Case-insensitive search
                        }
                      }
                    : undefined,
                  include: {
                    Page: {
                      select: {
                        pageId: true,
                        pageName: true,
                        pageDescription: true,
                        status: true,
                        createdAt: true,
                        updatedAt: true,
                        deletedAt: true,
                        funnelId: true,
                        landingPageId: true,
                        conversionGoal: true,
                        aiEnhanced: true,
                        siteHsrId: true,
                        pagePath: true,
                        tagName: true,
                        multipleForm: true
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    })
    if (!userLandings?.AgencyUser?.Landing) {
      // console.log('No landing pages found.')
      return { landings: [], totalCount: 0 }
    }

    const landingPages: ExtendedLandingPage[] = []
    // Iterate through AgencyUser.Landing to collect landing pages.
    userLandings?.AgencyUser?.Landing.forEach(landing => {
      landing.LandingPages.forEach(landingPage => {
        landingPages.push({
          ...landingPage,
          Page: landingPage.Page.map(val => ({
            ...val,
            contentJson: {},
            aiContentJson: {},
            pageContext: [],
            shortUrl: null,
            publishedStatus: val.status || false
          })),
          email: userLandings.email,
          subAccountId: landing.SubAccount?.id || ''
        })
      })
    })

    const totalCount = landingPages?.length
    const paginatedLandingPages = landingPages?.slice(
      skip,
      (skip ?? 0) + (take ?? landingPages?.length)
    )

    return { landings: paginatedLandingPages, totalCount: totalCount }
  } catch (error) {
    console.log(error)
    return { landings: [], totalCount: 0 }
  }
}

// export const getAllLandings = async (email: string) => {
//   const user = await prisma.user.findUnique({
//     where: { email },
//     select: {
//       Agency: {
//         select: {
//           SubAccount: {
//             select: {
//               Landings: {
//                 include: {
//                   SubAccount: true,
//                   LandingPages: true,
//                   //include user information
//                   User: {
//                     select: {
//                       email: true,
//                       userId: true
//                     }
//                   }
//                   //include user information
//                 }
//               }
//             }
//           }
//         }
//       }
//     }
//   })

//   const allLandings: (LandingPage & {
//     subAccountId: string
//     //include user information
//     userId: string | null
//     userEmail: string | null
//     //include user information
//   })[] = []

//   user?.Agency?.SubAccount.forEach(account => {
//     account.Landings.forEach(landing => {
//       landing.LandingPages.forEach(landingPage => {
//         allLandings.push({
//           ...landingPage,
//           subAccountId: landing.subAccountId,
//           //include user information
//           userId: landing.userId,
//           userEmail: landing.User?.email || null
//           //include user information
//         })
//       })
//     })
//   })

//   return allLandings
// }

export const getSingleLandingPage = async (
  landingPageId: string
): Promise<ExtendedLandingPage | null> => {
  try {
    // Fetch the single landing page by its ID along with its related data
    const landingPage = await prisma.landingPage.findUnique({
      where: { landingPageId },
      include: {
        Page: true,
        Landing: {
          include: {
            AgencyUser: {
              select: {
                user: {
                  select: {
                    email: true
                  }
                }
              }
            }
          }
        }
      }
    })

    if (!landingPage) {
      return null
    }

    // Return extended landing page with email and subAccountId.
    return {
      ...landingPage,
      email: landingPage.Landing.AgencyUser?.user?.email || '',
      subAccountId: landingPage.Landing?.subAccountId ?? ''
    }
  } catch (error) {
    console.log(error)
    return null
  }
}

export const getAllPagesForLandings = async (
  landingPageId: string
): Promise<Page[]> => {
  try {
    const allpages = await prisma.page.findMany({
      where: {
        landingPageId
      }
    })
    return allpages
  } catch (error) {
    console.log(error)
    return []
  }
}

export const DeleteLanding = async (id: string, subAccountId: string) => {
  try {
    // console.log('Starting deletion process for landingPage:', id)

    const landingPage = await prisma.landingPage.findFirst({
      where: { landingPageId: id },
      include: {
        Landing: true,
        Page: {
          include: {
            Section: true
          }
        }
      }
    })

    // console.log('Found landing page with related data:', landingPage)

    if (landingPage && landingPage.Landing.subAccountId === subAccountId) {
      // Use transaction to ensure all deletions succeed or none do
      return await prisma.$transaction(async tx => {
        // 1. First delete all sections for each page
        for (const page of landingPage.Page) {
          // console.log('Deleting sections for page:', page.pageId)
          await tx.section.deleteMany({
            where: { pageId: page.pageId }
          })
        }

        // 2. Then delete all pages
        // console.log('Deleting pages for landing page:', id)
        await tx.page.deleteMany({
          where: { landingPageId: id }
        })

        // 3. Finally delete the landing page
        // console.log('Deleting landing page:', id)
        return await tx.landingPage.delete({
          where: { landingPageId: id }
        })
      })
    }

    throw new Error('Landing page not found or unauthorized')
  } catch (error) {
    console.error('Error deleting landing page:', error)
    throw error
  }
}

// export const DuplicateLanding = async (landingPageId: string) => {
//   const duplicateLanding = await prisma.landingPage.findUnique({
//     where: { landingPageId },
//     include: {
//       Landing: true,
//       Page: true
//     }
//   })

//   if (duplicateLanding && duplicateLanding.Landing) {
//     const { idSite } = await motomoCreateSite(duplicateLanding.name)
//     const originalPage = duplicateLanding.Page[0]

//     const newLandingPage = await prisma.landingPage.create({
//       data: {
//         landingId: duplicateLanding.landingId,
//         order: duplicateLanding.order,
//         name: duplicateLanding.name + ' duplicate',
//         previewImage: duplicateLanding.previewImage,
//         url: duplicateLanding.url,
//         visits: 0,
//         siteId: idSite,
//         utmParams: duplicateLanding.utmParams,
//         landingPageId: v4(),
//         // Duplicate all pages with their content
//         Page: {
//           create: {
//             pageName: 'index.html',
//             pageDescription: originalPage?.pageDescription || 'Main page',
//             contentJson: originalPage?.contentJson as Prisma.InputJsonValue,
//             status: originalPage?.status ?? true,
//             conversionGoal: originalPage?.conversionGoal ?? 0,
//             aiContentJson: originalPage?.aiContentJson as Prisma.InputJsonValue,
//             aiEnhanced: originalPage?.aiEnhanced ?? false,
//             siteHsrId: originalPage?.siteHsrId ?? -1
//           }
//         }
//       },
//       include: {
//         Landing: {
//           select: {
//             subAccountId: true
//           }
//         }
//       }
//     })

//     console.log('Created duplicate landing page:', {
//       id: newLandingPage.landingPageId,
//       utmParams: newLandingPage.utmParams
//     })

//     return {
//       ...newLandingPage,
//       subAccountId: newLandingPage.Landing.subAccountId
//     }
//   }
//   return null
// }

export const DuplicateLanding = async (
  landingPageId: string
): Promise<ExtendedLandingPage | null> => {
  try {
    const duplicateLanding = await prisma.landingPage.findUnique({
      where: { landingPageId },
      include: {
        Landing: true,
        Page: true
      }
    })

    if (!duplicateLanding || !duplicateLanding.Landing) {
      // console.log('Landing page or related data not found')
      return null
    }

    const { idSite } = await motomoCreateSite(duplicateLanding.name)

    const newLandingPage = await prisma.landingPage.create({
      data: {
        landingId: duplicateLanding.landingId,
        order: duplicateLanding.order,
        name: duplicateLanding.name + ' duplicate',
        previewImage: duplicateLanding.previewImage,
        url: duplicateLanding.url,
        visits: 0, // Reset visits count
        siteId: idSite, // Use the new site created on Motomo
        utmParams: duplicateLanding.utmParams,
        landingPageId: v4() // Generate a new unique ID for the duplicated landing page
      }
    })

    // Step 3: Prepare an array to store the duplicated pages
    const duplicatedPagesPromises = duplicateLanding.Page.map(
      async originalPage => {
        // Step 4: Create a duplicate for each page
        return prisma.page.create({
          data: {
            pageName: originalPage.pageName,
            pageDescription: originalPage.pageDescription || 'Main page',
            contentJson: originalPage.contentJson as Prisma.InputJsonValue,
            status: originalPage.status ?? true, // Default status to true
            conversionGoal: originalPage.conversionGoal ?? 0, // Default to 0 if not provided
            aiContentJson: originalPage.aiContentJson as Prisma.InputJsonValue,
            aiEnhanced: originalPage.aiEnhanced ?? false,
            siteHsrId: originalPage.siteHsrId ?? -1, // Use the original `siteHsrId` or default to -1
            tagName: `${originalPage.pageName} Page`, // Add tagName
            LandingPage: {
              connect: {
                landingPageId: newLandingPage.landingPageId
              }
            }
          }
        })
      }
    )

    // Step 5: Wait for all pages to be created
    const duplicatedPages = await Promise.all(duplicatedPagesPromises)

    // console.log(duplicatedPages)

    // Step 7: Return the new landing page with the extended data (including subAccountId)
    //console.log('Created duplicate landing page:', {
    //   id: newLandingPage.landingPageId,
    //   utmParams: newLandingPage.utmParams
    // })

    const duplicateLanidngPage = await getSingleLandingPage(
      newLandingPage.landingPageId
    )

    return duplicateLanidngPage
  } catch (error) {
    console.error('Error duplicating landing page:', error)
    return null // Return null in case of any error
  }
}

export const createlandingPage = async (
  name: string,
  landingId: string,
  subAccountId: string | undefined,
  email: string,
  userId?: string,
) => {
  let subId = subAccountId
  let agencyId = ''
  // Keep existing subaccount logic
  console.log('in the first')
  if (!subAccountId) {
    const existingAgencySubAccount = await prisma.user.findUnique({
      where: { email },
      select: {
        Agency: {
          select: {
            id: true,
            SubAccount: {
              select: { id: true }
            }
          }
        }
      }
    })
    console.log(existingAgencySubAccount,'existingAgencySubAccount')
    subId = existingAgencySubAccount?.Agency?.SubAccount[0].id || ''
    agencyId = existingAgencySubAccount?.Agency?.id || ""
  }
  console.log('in the second')
  const { idSite } = await motomoCreateSite(name)

  // Get user for the relationship


  if (!userId) throw new Error('User not found')
  // new code to include userId ends
  console.log('in the third')
  console.log(subId,'subId')
  console.log(agencyId, 'agencyId')
  const response = await prisma.landingPage.create({
    data: {
      landingPageId: v4(),
      Landing: {
        connectOrCreate: {
          where: {
            id: landingId || ''
          },
          create: {
            id: landingId || v4(),
            name: 'New Landing',
            SubAccount: {
              connectOrCreate: {
                where: {
                  id: subId
                },
                create: {
                  address: '',
                  city: '',
                  companyEmail: '',
                  companyPhone: '',
                  id: v4(),
                  country: '',
                  name: 'Sub account',
                  state: '',
                  subAccountLogo: '',
                  zipCode: '',
                  Agency: {
                    connectOrCreate: {
                      where: {
                        id: agencyId
                      },
                      create: {
                        address: '',
                        city: '',
                        companyEmail: '',
                        companyPhone: '',
                        id: v4(),
                        country: '',
                        name: 'my agency',
                        state: '',
                        zipCode: '',
                        agencyLogo: ''
                      }
                    }
                  }
                }
              }
            },
            // Connect via the AgencyUser relation rather than directly to User
            AgencyUser: {
              connect: {
                userId: userId
              }
            }
          }
        }
      },
      order: 0,
      name,
      siteId: idSite,
      // Create default page
      Page: {
        create: {
          pageName: 'home',
          pageDescription: 'Main page',
          status: true,
          contentJson: JSON.stringify([
            {
              content: [],
              id: '__body',
              name: 'Body',
              styles: { backgroundColor: 'white' },
              type: '__body'
            }
          ]),
          conversionGoal: 0,
          aiContentJson: {},
          aiEnhanced: false,
          siteHsrId: -1,
          tagName: 'index.html Page'
        }
      }
    }
  })
  console.log('in the fourth')
  const newLandingPage = await getSingleLandingPage(response.landingPageId)
  return newLandingPage
}

export const AddIdHsrToLandingPage = async (
  landingPageId: string,
  siteHsrId: number
) => {
  // Update siteHsrId in Page model instead of LandingPage
  await prisma.page.updateMany({
    where: {
      landingPageId,
      pageName: 'index.html'
    },
    data: {
      siteHsrId
    }
  })
}

export const AddIdHsrToPage = async (pageId: string, siteHsrId: number) => {
  // console.log('pageId AddIdHsrToPage', pageId, siteHsrId)
  try {
    await prisma.page.update({
      where: {
        pageId
      },
      data: {
        siteHsrId
      }
    })
  } catch (error) {
    console.log(error)
  }
}

export const fetchAnalytics = async (
  siteId: number,
  sideHsrId: number,
  period: string = 'last month'
): Promise<ResponseGetCountriesIframe & ResponseGetHeatMap> => {
  const [heatmapResult, regionalmapsResult] = await Promise.allSettled([
    getHeatMap(siteId, sideHsrId),
    getRegionalMapCountriesIframe(siteId, period)
  ])

  // console.log(heatmapResult, regionalmapsResult)
  const heatmap =
    heatmapResult.status === 'fulfilled'
      ? heatmapResult.value
      : { heatmapViewUrl: '' }
  const regionalmaps =
    regionalmapsResult.status === 'fulfilled'
      ? regionalmapsResult.value
      : { iframe_url: '' }

  return {
    heatmapViewUrl: heatmap?.heatmapViewUrl || '',
    iframe_url: regionalmaps?.iframe_url || ''
  }
}

export async function updateStripeKeys(
  email: string,
  keys: {
    test_publish_key?: string
    test_private_key?: string
    live_publish_key?: string
    live_private_key?: string
    stripe_mode?: StripeMode
  }
) {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
      select: { userId: true }
    })

    if (!user) {
      return { success: false, error: 'User not found' }
    }

    const updatedUser = await prisma.agencyUser.update({
      where: { userId: user.userId },
      data: keys,
      select: {
        id: true,
        test_publish_key: true,
        test_private_key: true,
        live_publish_key: true,
        live_private_key: true,
        stripe_mode: true
      }
    })

    return { success: true, data: updatedUser }
  } catch (error) {
    console.error('Error updating Stripe keys:', error)
    return { success: false, error }
  }
}

export async function getStripeKeys(email: string) {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
      select: { userId: true }
    })

    if (!user) {
      return { success: false, error: 'User not found' }
    }
    const agencyUser = await prisma.agencyUser.findUnique({
      where: { userId: user.userId },
      select: {
        id: true,
        test_publish_key: true,
        test_private_key: true,
        live_publish_key: true,
        live_private_key: true,
        stripe_mode: true
      }
    })

    if (!agencyUser) {
      return { success: false, error: 'Agency user not found' }
    }

    return { success: true, data: agencyUser }
  } catch (error) {
    console.error('Error fetching Stripe keys:', error)
    return { success: false, error }
  }
}

export async function fetchStripeProduct(email: string, productId: string) {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
      select: { userId: true }
    })

    if (!user) {
      return { success: false, error: 'User not found' }
    }
    const agencyUser = await prisma.agencyUser.findUnique({
      where: { userId: user.userId },
      select: {
        id: true,
        test_private_key: true,
        live_private_key: true,
        stripe_mode: true,
        Product: {
          where: { stripeProductId: productId },
          select: { id: true, stripeProductId: true }
        }
      }
    })

    if (!agencyUser) {
      return { success: false, error: 'Agency user not found' }
    }

    const secretKey =
      agencyUser.stripe_mode === 'LIVE'
        ? agencyUser.live_private_key
        : agencyUser.test_private_key

    if (!secretKey) {
      return { success: false, error: 'Stripe secret key not configured' }
    }

    const existingProduct = agencyUser.Product.find(
      p => p.stripeProductId === productId
    )

    const headers = {
      Authorization: `Bearer ${secretKey}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    }

    try {
      const [productResp, priceResp] = await Promise.all([
        axios.get(`https://api.stripe.com/v1/products/${productId}`, {
          headers
        }),
        axios.get(
          `https://api.stripe.com/v1/prices?product=${productId}&active=true&limit=1`,
          { headers }
        )
      ])

      const productData = productResp.data

      if (priceResp.data?.data?.[0]?.id) {
        const paymentLinksResp = await axios.get(
          `https://api.stripe.com/v1/payment_links?active=true`,
          {
            headers
          }
        )

        const relevantLink = paymentLinksResp.data?.data?.find(
          (link: { url: string }) => link.url
        )
        if (relevantLink) {
          productData.paymentLink = relevantLink.url
        }
      }

      if (!existingProduct && productData?.id) {
        await prisma.product.create({
          data: {
            id: v4(),
            stripeProductId: productData.id,
            agencyUserId: agencyUser.id,
            updatedAt: new Date()
          } as Product
        })
      }

      return {
        success: true,
        data: productData,
        isExistingProduct: !!existingProduct
      }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (stripeError: any) {
      console.error(
        'Stripe API error:',
        stripeError.response?.data || stripeError.message
      )
      return {
        success: false,
        error: 'Failed to fetch data from Stripe',
        details:
          stripeError.response?.data?.error?.message || stripeError.message
      }
    }
  } catch (error) {
    console.error('Error in fetchStripeProduct:', error)
    return {
      success: false,
      error: 'Error processing request',
      details: error instanceof Error ? error.message : String(error)
    }
  }
}

// export const getFormSubmissions = async (landingPageId: string) => {
//   try {
//     const landingpage = await prisma.landingPage.findFirst({
//       where: {
//         landingPageId
//       },
//       select: {
//         Page: {
//           select: {
//             FormSubmission: true
//           }
//         }
//       }
//     })
//     const submissions: FormSubmission[] = []
//     landingpage?.Page.forEach(page => {
//       page.FormSubmission.forEach(submission => {
//         submissions.push(submission)
//       })
//     })
//     console.log(submissions)
//     return submissions.filter(submission => submission.typeOf === 'Contact_Us')
//   } catch (error) {
//     console.log(error)
//     return []
//   }
// }

export const getPageContentAfterAIGeneration = async (
  pageId: string,
  landingPageId: string
) => {
  const page = await prisma.page.findFirst({
    where: {
      pageId,
      landingPageId
    },
    select: {
      contentJson: true,
      aiContentJson: true,
      aiEnhanced: true
    }
  })

  if (!page) {
    throw new Error('Page not found')
  }

  // Parse JSON fields if they're stored as strings
  const parsedContent = {
    contentJson:
      typeof page.contentJson === 'string'
        ? JSON.parse(page.contentJson)
        : page.contentJson,
    aiContentJson:
      typeof page.aiContentJson === 'string'
        ? JSON.parse(page.aiContentJson)
        : page.aiContentJson,
    aiEnhanced: page.aiEnhanced
  }

  return parsedContent
}

export const setStripeCustomerId = async (stripeCustomerId: string, userEmail: string) => {
  // const supabase = createClient()

  // const {
  //   data: { user },
  //   error: authError
  // } = await supabase.auth.getUser()

  // if (authError || !user || !user.email) {
  //   return { success: false, error: 'User not authenticated' }
  // }

  const updatedUser = await prisma.user.update({
    where: { email: userEmail },
    data: { stripeCustomerId }
  })

  if (!updatedUser) {
    return { success: false, error: 'Failed to update user' }
  }

  return { success: true, error: '' }
}

// export const getStripeCustomerId = async () => {
//   const supabase = createClient()

//   const {
//     data: { user },
//     error: authError
//   } = await supabase.auth.getUser()

//   if (authError || !user || !user.email) {
//     return { success: false, error: 'User not authenticated' }
//   }

//   const foundUser = await prisma.user.findUnique({
//     where: { email: user.email },
//     select: { stripeCustomerId: true }
//   })

//   if (!foundUser || !foundUser.stripeCustomerId) {
//     return { success: false, error: 'User or stripeCustomerId not found' }
//   }

//   return {
//     success: true,
//     stripeCustomerId: foundUser.stripeCustomerId,
//     error: ''
//   }
// }

export const getAgencyUserForm = async () => {
  const supabase = createClient()

  const {
    data: { user },
    error: authError
  } = await supabase.auth.getUser()

  if (authError || !user || !user.email) {
    return { success: false, error: 'User not authenticated' }
  }

  const foundUser = await prisma.user.findUnique({
    where: { email: user.email },
    select: { userId: true }
  })
  if (!foundUser || !foundUser.userId) {
    return { success: false, error: 'User not found' }
  }

  const agencyUser = await prisma.agencyUser.findUnique({
    where: { userId: foundUser.userId },
    select: { id: true, userId: true, agencyId: true }
  })

  return {
    success: true,
    agencyUser,
    error: ''
  }
}

export const getLandingPageUrl = async (landingPageId: string) => {
  const landingPage = await prisma.landingPage.findUnique({
    where: { landingPageId },
    select: { url: true, siteId: true }
  })
  if (landingPage && landingPage.siteId !== -1) {
    return landingPage.url
  }
  return null
}

export const RenameLanding = async (
  landingPageId: string,
  newName: string
): Promise<LandingPage | null> => {
  try {
    const updatedLanding = await prisma.landingPage.update({
      where: { landingPageId },
      data: { name: newName }
    })

    return updatedLanding
  } catch (error) {
    console.error('Error renaming landing page:', error)
    return null
  }
}

export const checkExistingLead = async (
  email: string,
  agencyUserId: string
) => {
  try {
    const existingLead = await prisma.leads.findFirst({
      where: { userEmail: email, agencyUserId: agencyUserId }
    })
    return existingLead
  } catch (error) {
    console.error('Error checking existing lead:', error)
    return null
  }
}

export async function getAuthenticatedDomainsByAgencyId(agencyId: string) {
  try {
    const domains = await prisma.authenticatedDomain.findFirst({
      where: {
        agencyId
      }
    })

    return {
      success: true,
      data: domains
    }
  } catch (error) {
    console.error('Error fetching authenticated domains:', error)
    return {
      success: false,
      error
    }
  }
}

export const updatePageContext = async (
  pageId: string,
  originalPrompt: string,
  sectionPrompts: Array<string>,
  pageContent: string
) => {
  try {
    const page = await prisma.page.update({
      where: { pageId },
      data: {
        pageContext: { originalPrompt, sectionPrompts, pageContent }
      }
    })
    return {
      success: true
      // page
    }
  } catch (error) {
    return {
      success: false,
      error
    }
  }
}

export const savePageMessage = async (
  pageId: string,
  sender: string,
  message: string,
  editMode: boolean,
  choices?: Array<{ id: number; text: string }> | null,
  variants?: Array<{ id: number; description: string; html: string }> | null
) => {
  try {
    // First get existing messages
    const page = await prisma.landingPage.findUnique({
      where: { landingPageId: pageId },
      select: { pageMessages: true }
    })

    // Initialize messages array - handle JSONB null/empty case
    const existingMessages = page?.pageMessages || []

    // Add new message
    const newMessage = {
      sender,
      message,
      editMode,
      choices,
      variants,
      timestamp: new Date().toISOString()
    }

    // Update the page with new messages array
    const updatedPage = await prisma.landingPage.update({
      where: { landingPageId: pageId },
      data: {
        // For JSONB, we don't need JSON.stringify as Prisma handles it
        pageMessages: Array.isArray(existingMessages)
          ? [...existingMessages, newMessage]
          : [newMessage]
      }
    })

    return {
      success: true,
      data: updatedPage
    }
  } catch (error) {
    console.error('Error saving page message:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred'
    }
  }
}

export const getPageMessages = async (pageId: string) => {
  try {
    const page = await prisma.landingPage.findUnique({
      where: { landingPageId: pageId },
      select: { pageMessages: true }
    })

    // For JSONB, Prisma automatically handles the parsing
    return {
      success: true,
      data: page?.pageMessages || []
    }
  } catch (error) {
    console.error('Error fetching page messages:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
      data: []
    }
  }
}

export const getPageContext = async (pageId: string) => {
  try {
    const page = await prisma.page.findUnique({
      where: { pageId }
    })

    // For JSONB, Prisma automatically handles the parsing
    return {
      success: true,
      data: page
    }
  } catch (error) {
    console.error('Error fetching page messages:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
      data: {}
    }
  }
}
