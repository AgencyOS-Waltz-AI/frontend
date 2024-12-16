'use server'

import prisma from '@/prisma/prisma-client'
import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { UpsertLandingPage } from '@/types/projectTypes'
import { type LandingPage, Prisma } from '@prisma/client'
import { v4 } from 'uuid'
import {
  // createHeatMap,
  getHeatMap,
  // getMatomoSite,
  getRegionalMapCountriesIframe,
  motomoCreateSite,
  ResponseGetCountriesIframe,
  ResponseGetHeatMap
} from './services'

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

export const createLanding = async (
  newLanding: Prisma.LandingCreateWithoutLandingPagesInput
) => {
  return prisma.landing.create({
    data: {
      ...newLanding
    }
  })
}

export const getAllLandings = async (email: string) => {
  const user = await prisma.user.findUnique({
    where: {
      email
    },
    select: {
      Agency: {
        select: {
          SubAccount: {
            select: {
              Landings: {
                include: {
                  SubAccount: true,
                  LandingPages: true
                }
              }
            }
          }
        }
      }
    }
  })
  const allLandings: (LandingPage & { subAccountId: string })[] = []
  user?.Agency?.SubAccount.forEach(account => {
    account.Landings.forEach(landing => {
      landing.LandingPages.forEach(landingPage => {
        allLandings.push({
          ...landingPage,
          subAccountId: landing.subAccountId
        })
      })
    })
  })

  return allLandings
}

// export const DeleteLanding = async (id: string, subAccountId: string) => {
//   const landingPage = await prisma.landingPage.findUnique({
//     where: {
//       landingPageId: id
//     },
//     select: {
//       Landing: {
//         select: {
//           subAccountId: true
//         }
//       }
//     }
//   })
//   console.log(id, landingPage)
//   if (landingPage && landingPage.Landing.subAccountId === subAccountId) {
//     return await prisma.landingPage.delete({
//       where: {
//         landingPageId: id
//       }
//     })

export const DeleteLanding = async (id: string, subAccountId: string) => {
  try {
    console.log('Starting deletion process for landingPage:', id)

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

    console.log('Found landing page with related data:', landingPage)

    if (landingPage && landingPage.Landing.subAccountId === subAccountId) {
      // Use transaction to ensure all deletions succeed or none do
      return await prisma.$transaction(async tx => {
        // 1. First delete all sections for each page
        for (const page of landingPage.Page) {
          console.log('Deleting sections for page:', page.pageId)
          await tx.section.deleteMany({
            where: { pageId: page.pageId }
          })
        }

        // 2. Then delete all pages
        console.log('Deleting pages for landing page:', id)
        await tx.page.deleteMany({
          where: { landingPageId: id }
        })

        // 3. Finally delete the landing page
        console.log('Deleting landing page:', id)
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

export const DuplicateLanding = async (landingPageId: string) => {
  const duplicateLanding = await prisma.landingPage.findUnique({
    where: { landingPageId },
    include: { Landing: true }
  })

  if (duplicateLanding && duplicateLanding.Landing) {
    const { idSite } = await motomoCreateSite(duplicateLanding.name)

    const newLandingPage = await prisma.landingPage.create({
      data: {
        aiContentJson: duplicateLanding.aiContentJson
          ? duplicateLanding.aiContentJson
          : '',
        aiEnhanced: duplicateLanding.aiEnhanced,
        content: duplicateLanding.content as Prisma.InputJsonValue,
        landingId: duplicateLanding.landingId,
        order: duplicateLanding.order,
        name: duplicateLanding.name + ' duplicate',
        previewImage: duplicateLanding.previewImage,
        url: duplicateLanding.url,
        visits: 0,
        siteId: idSite,
        siteHsrId: -1,
        utmParams: duplicateLanding.utmParams,
        landingPageId: v4()
      },
      include: {
        Landing: {
          select: {
            subAccountId: true
          }
        }
      }
    })

    console.log('Created duplicate landing page:', {
      id: newLandingPage.landingPageId,
      utmParams: newLandingPage.utmParams
    })

    return {
      ...newLandingPage,
      subAccountId: newLandingPage.Landing.subAccountId
    }
  }
  return null
}

export const createlandingPage = async (
  name: string,
  landingId: string,
  subAccountId: string,
  email: string
) => {
  let subId: string = subAccountId
  let agencyId: string = ''
  if (!subAccountId) {
    const existingAgencySubAccount = await prisma.user.findUnique({
      where: {
        email
      },
      select: {
        Agency: {
          select: {
            id: true,
            SubAccount: {
              select: {
                id: true
              }
            }
          }
        }
      }
    })
    subId = existingAgencySubAccount?.Agency?.SubAccount[0].id || ''
    agencyId = existingAgencySubAccount?.Agency?.id || ''
  }
  const { idSite } = await motomoCreateSite(name)
  const newLandingPage = await prisma.landingPage.create({
    data: {
      landingPageId: v4(),
      Landing: {
        connectOrCreate: {
          where: {
            id: landingId || '',
            subAccountId: subId
          },
          create: {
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
            name: 'New Landing',
            id: v4()
          }
        }
      },
      aiEnhanced: false,
      order: 0,
      name,
      siteId: idSite,
      siteHsrId: -1
    },
    include: {
      Landing: {
        select: {
          id: true,
          subAccountId: true
        }
      }
    }
  })
  return {
    ...newLandingPage,
    subAccountId: newLandingPage.Landing.subAccountId
  }
}

export const AddIdHsrToLandingPage = async (
  landingPageId: string,
  siteHsrId: number
) => {
  await prisma?.landingPage.update({
    where: {
      landingPageId
    },
    data: {
      siteHsrId
    }
  })
}

// 'use server'

// import prisma from '@/prisma/prisma-client'
// import { createClient } from '@/utils/supabase/server'
// import { revalidatePath } from 'next/cache'
// import { UpsertLandingPage } from '@/types/projectTypes'
// // import { Prisma } from '@prisma/client'
// import { type LandingPage, Prisma } from '@prisma/client'
// import { v4 } from 'uuid'

// export const saveActivityLogsNotification = async ({
//   agencyId,
//   description,
//   subaccountId
// }: {
//   agencyId?: string
//   description: string
//   subaccountId?: string
// }) => {
//   const supabase = createClient()

//   // Get the authenticated user from Supabase
//   const {
//     data: { user: authUser },
//     error
//   } = await supabase.auth.getUser()

//   if (error) {
//     console.log('Error fetching user:', error.message)
//     return
//   }

//   let userData
//   if (!authUser) {
//     // If the user is not authenticated, try to find a user by subaccount
//     const response = await prisma.user.findFirst({
//       where: {
//         Agency: {
//           SubAccount: {
//             some: { id: subaccountId }
//           }
//         }
//       }
//     })
//     if (response) {
//       userData = response
//     }
//   } else {
//     // If the user is authenticated, find them in the Prisma database by email
//     userData = await prisma.user.findUnique({
//       where: { email: authUser.email }
//     })
//   }

//   if (!userData) {
//     console.log('Could not find a user')
//     return
//   }

//   let foundAgencyId = agencyId
//   if (!foundAgencyId) {
//     if (!subaccountId) {
//       throw new Error(
//         'You need to provide atleast an agency Id or subaccount Id'
//       )
//     }
//     const response = await prisma.subAccount.findUnique({
//       where: { id: subaccountId }
//     })
//     if (response) foundAgencyId = response.agencyId
//   }
//   // Create the notification, either connecting to the subaccount or just the agency
//   if (subaccountId) {
//     await prisma.notification.create({
//       data: {
//         notification: `${userData.firstName} ${userData.lastName} | ${description}`,
//         User: {
//           connect: {
//             userId: userData.userId
//           }
//         },
//         Agency: {
//           connect: {
//             id: foundAgencyId
//           }
//         },
//         SubAccount: {
//           connect: { id: subaccountId }
//         }
//       }
//     })
//   } else {
//     await prisma.notification.create({
//       data: {
//         notification: `${userData.firstName} ${userData.lastName} | ${description}`,
//         User: {
//           connect: {
//             userId: userData.userId
//           }
//         },
//         Agency: {
//           connect: {
//             id: foundAgencyId
//           }
//         }
//       }
//     })
//   }
// }

// export const upsertContact = async (
//   contact: Prisma.ContactUncheckedCreateInput
// ) => {
//   const response = await prisma.contact.upsert({
//     where: { id: contact.id || v4() },
//     update: contact,
//     create: contact
//   })
//   return response
// }

// export const upsertLandingPage = async (
//   subaccountId: string,
//   landingPage: UpsertLandingPage,
//   landingId: string
// ) => {
//   if (!subaccountId || !landingId) return
//   const response = await prisma.landingPage.upsert({
//     where: { landingPageId: landingPage.landingPageId || '' },
//     update: { ...landingPage },
//     create: {
//       ...landingPage,
//       content: landingPage.content
//         ? landingPage.content
//         : JSON.stringify([
//             {
//               content: [],
//               id: '__body',
//               name: 'Body',
//               styles: { backgroundColor: 'white' },
//               type: '__body'
//             }
//           ]),
//       landingId
//     }
//   })

//   revalidatePath(`/subaccount/${subaccountId}/landings/${landingId}`, 'page')
//   return response
// }

// export const getLandingPageDetails = async (landingPageId: string) => {
//   const response = await prisma.landingPage.findUnique({
//     where: {
//       landingPageId: landingPageId
//     }
//   })

//   return response
// }

// export const getLanding = async (landingId: string) => {
//   const landing = await prisma.landing.findUnique({
//     where: { id: landingId },
//     include: {
//       LandingPages: {
//         orderBy: {
//           order: 'asc'
//         }
//       }
//     }
//   })

//   return landing
// }

// export const getMedia = async (subaccountId: string) => {
//   const mediafiles = await prisma.subAccount.findUnique({
//     where: {
//       id: subaccountId
//     },
//     include: { Asset: true }
//   })
//   return mediafiles
// }

export const fetchAnalytics = async (
  siteId: number,
  sideHsrId: number
): Promise<ResponseGetCountriesIframe & ResponseGetHeatMap> => {
  const [heatmapResult, regionalmapsResult] = await Promise.allSettled([
    getHeatMap(siteId, sideHsrId),
    getRegionalMapCountriesIframe(siteId)
  ])

  console.log(heatmapResult, regionalmapsResult)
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
