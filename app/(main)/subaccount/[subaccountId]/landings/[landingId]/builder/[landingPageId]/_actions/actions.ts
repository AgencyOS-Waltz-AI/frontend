'use server'

import prisma from '@/prisma/prisma-client'
import { Prisma } from '@prisma/client'
import { v4 as uuid } from 'uuid'

// Define the type that matches GrapesJS's ProjectData structure
export type GrapesProjectData = {
  pages?: Array<{
    id: string
    type: string
    frames: Array<{
      component: {
        type: string
        components: unknown[]
        stylable?: string[]
      }
    }>
  }>
  assets?: unknown[]
  styles?: unknown[]
  css?: string // Direct string
  html?: string // Direct string
  [key: string]: unknown // Add index signature for other potential properties
}

interface SectionAttributes {
  'data-section-id'?: string
  'data-section-position'?: string
  'data-section-name'?: string
  'data-section-description'?: string
  'data-section-type'?: string
  'data-is-section'?: string
  'data-block-id'?: string
  [key: string]: unknown
}

interface Section {
  attributes?: SectionAttributes
  type?: string
  tagName?: string
  components?: unknown[]
  [key: string]: unknown
}

const funnelId = -1

export async function saveLandingPage(
  landingPageId: string,
  pageId: string,
  content: GrapesProjectData,
  utmParams?: string | null,
  url?: string
) {
  try {
    // Start a transaction to ensure all updates are atomic

    const wrapper = content.pages?.[0]?.frames?.[0]?.component
    const sections = (wrapper?.components?.filter(comp => {
      const section = comp as Section
      const attrs = section.attributes || {}
      console.log('attributes', attrs)
      return attrs['data-is-section'] === 'true'
    }) || []) as Section[]
    const newSectionIds = sections.map(
      section => section.attributes?.['data-section-id']
    )

    const result = await prisma.$transaction(
      async tx => {
        // 1. Update Landing Page basic info and ensure userId is set
        // const updateData: Prisma.LandingPageUpdateInput = {
        //   updatedAt: new Date()
        const landingPage = await tx.landingPage.findUnique({
          where: { landingPageId },
          include: {
            Landing: true
          }
        })

        // if (utmParams !== undefined) {
        //   updateData.utmParams = utmParams
        // }
        if (!landingPage) {
          throw new Error('Landing page not found')
        }

        // if (url) {
        //   updateData.url = url
        // }
        const updateData: Prisma.LandingPageUpdateInput = {
          updatedAt: new Date(),
          utmParams: utmParams !== undefined ? utmParams : undefined,
          url: url || undefined
        }

        const updatedPage = await tx.landingPage.update({
          where: { landingPageId },
          data: updateData
        })

        // 2. Get or Create Page with proper content handling
        let page = await tx.page.findFirst({
          where: {
            landingPageId,
            pageId
          },
          include: {
            Section: true
          }
        })

        if (!page) {
          // Create the page with content and default values from schema
          page = await tx.page.create({
            data: {
              pageId: uuid(),
              landingPageId,
              pageName: 'index.html',
              pageDescription: 'main',
              contentJson: content as unknown as Prisma.InputJsonValue,
              status: true,
              conversionGoal: 0,
              funnelId // Default value for funnelId
              // aiContentJson: {},
              // aiEnhanced: false,
              // siteHsrId: -1
            },
            include: {
              Section: true
            }
          })
        } else {
          // Update existing page with new content
          page = await tx.page.update({
            where: { pageId: page.pageId },
            data: {
              contentJson: content as unknown as Prisma.InputJsonValue,
              updatedAt: new Date()
            },
            include: {
              Section: true
            }
          })
        }

        // 3. Handle Sections
        // Delete sections that are no longer present
        const sectionIdsToDelete = page.Section.filter(
          section => !newSectionIds.includes(section.sectionId)
        ).map(section => section.sectionId)

        if (sectionIdsToDelete.length > 0) {
          await tx.section.deleteMany({
            where: {
              sectionId: {
                in: sectionIdsToDelete
              }
            }
          })
        }

        console.log('Deleted sections:', sectionIdsToDelete)

        // Create or update sections
        const sectionPromises = sections.map(async (section: Section) => {
          const attributes = section.attributes || {}
          const isWhoopGoSection =
            attributes['data-section-name']?.startsWith('whoopgo-')
          const position = parseInt(
            attributes['data-section-position'] || '0',
            10
          )

          // Ensure we have string values for required fields
          const sectionId = section.attributes?.['data-section-id'] || uuid()
          let sectionName, sectionDescription

          if (isWhoopGoSection) {
            // Preserve WhoopGo section names and descriptions
            sectionName = attributes['data-section-name']
            sectionDescription =
              attributes['data-section-description'] || `${sectionName} section`
          } else {
            // Original handling for non-WhoopGo sections
            sectionName = attributes['data-section-name'] || 'Unknown Section'
            sectionDescription =
              attributes['data-section-description'] ||
              `Unknown Section at position ${position}`
          }

          return tx.section.upsert({
            where: {
              sectionId
            },
            update: {
              sectionName,
              sectionDescription,
              contentJson: section as unknown as Prisma.InputJsonValue,
              status: true,
              order: position
            },
            create: {
              sectionId,
              pageId: page.pageId,
              sectionName: sectionName || 'Default Section',
              sectionDescription,
              contentJson: section as unknown as Prisma.InputJsonValue,
              status: true,
              order: position
            }
          })
        })

        await Promise.all(sectionPromises)

        return { updatedPage, page }
      },
      {
        timeout: 60000,
        maxWait: 5000
      }
    )

    return { success: true, data: result.updatedPage }
  } catch (error) {
    console.error('Error in saveLandingPage:', error)
    return { success: false, error }
  }
}

export async function markLandingPageAsEnhanced(landingPageId: string) {
  try {
    // Update aiEnhanced in Page model instead of LandingPage
    const updatedPage = await prisma.page.updateMany({
      where: {
        landingPageId,
        pageName: 'index.html'
      },
      data: {
        aiEnhanced: true,
        updatedAt: new Date()
      }
    })

    return { success: true, data: updatedPage }
  } catch (error) {
    console.error('Error updating page AI status:', error)
    return { success: false, error }
  }
}
// export async function updateLandingPageUtmParams(
//   landingPageId: string,
//   utmParams: string | null
// ) {
//   try {
//     const updatedPage = await prisma.landingPage.update({
//       where: {
//         landingPageId
//       },
//       data: {
//         utmParams,
//         updatedAt: new Date()
//       }
//     })
//     return { success: true, data: updatedPage }
//   } catch (error) {
//     console.error('Error updating UTM params:', error)
//     return { success: false, error }
//   }
// }

// export async function updateLandingPageUtmParams(
//   landingPageId: string,
//   utmParams: string | null
// ) {
//   try {
//     const updatedPage = await prisma.landingPage.update({
//       where: {
//         landingPageId
//       },
//       data: {
//         utmParams,
//         updatedAt: new Date()
//       }
//     })
//     return { success: true, data: updatedPage }
//   } catch (error) {
//     console.error('Error updating UTM params:', error)
//     return { success: false, error }
//   }
// }

// export async function prepareForPublishing(landingPageId: string) {
//   try {
//     // Get the landing page with its associated Page content
//     const landingPage = await prisma.landingPage.findUnique({
//       where: { landingPageId },
//       include: {
//         Page: {
//           where: {
//             pageName: 'index.html'
//           },
//           select: {
//             contentJson: true,
//             pageId: true,
//             Section: {
//               orderBy: {
//                 order: 'asc'
//               },
//               select: {
//                 contentJson: true,
//                 sectionId: true,
//                 sectionName: true,
//                 order: true
//               }
//             }
//           }
//         },
//         Landing: {
//           select: {
//             userId: true,
//             subAccountId: true,
//             domain: true,
//             subDomainName: true
//           }
//         }
//       }
//     })

//     if (!landingPage || !landingPage.Page[0]) {
//       throw new Error('Landing page or its content not found')
//     }

//     // Prepare the content for publishing
//     const mainPage = landingPage.Page[0]
//     const publishData = {
//       landingPageId,
//       content: mainPage.contentJson,
//       sections: mainPage.Section,
//       siteId: landingPage.siteId,
//       domain: landingPage.Landing.domain,
//       subDomainName: landingPage.Landing.subDomainName,
//       userId: landingPage.Landing.userId,
//       subAccountId: landingPage.Landing.subAccountId
//     }

//     return { success: true, data: publishData }
//   } catch (error) {
//     console.error('Error preparing for publishing:', error)
//     return { success: false, error }
//   }
// }

// // Add a new function to handle post-publish updates
// export async function updatePublishStatus(
//   landingPageId: string,
//   publishData: {
//     domain?: string
//     subDomainName?: string
//     published?: boolean
//   }
// ) {
//   try {
//     const { domain, subDomainName, published } = publishData

//     await prisma.landing.update({
//       where: {
//         id: (
//           await prisma.landingPage.findUnique({
//             where: { landingPageId },
//             select: { landingId: true }
//           })
//         )?.landingId
//       },
//       data: {
//         domain,
//         subDomainName,
//         published: published ?? true,
//         updatedAt: new Date()
//       }
//     })

//     return { success: true }
//   } catch (error) {
//     console.error('Error updating publish status:', error)
//     return { success: false, error }
//   }
// }
export async function saveCustomPage(
  landingPageId: string,
  content: GrapesProjectData,
  pageName: string,
  utmParams?: string | null,
  subDomain?: string
) {
  try {
    const result = await prisma.$transaction(
      async tx => {
        // 1. Update Landing Page
        const updateData: Prisma.LandingPageUpdateInput = {
          content: content as unknown as Prisma.InputJsonValue,
          updatedAt: new Date()
        }

        if (utmParams !== undefined) {
          updateData.utmParams = utmParams
        }

        if (subDomain) {
          updateData.allocatedDomain = subDomain
        }

        const updatedPage = await tx.landingPage.update({
          where: { landingPageId },
          data: updateData
        })

        // 2. Check if page exists with the custom pageName
        let page = await tx.page.findFirst({
          where: {
            landingPageId,
            pageName
          }
        })

        if (!page) {
          // Create new page if it doesn't exist
          const pageId = uuid()
          page = await tx.page.create({
            data: {
              pageId,
              funnelId,
              landingPageId,
              pageName,
              pageDescription: `Custom page - ${pageName}`,
              contentJson: content as unknown as Prisma.InputJsonValue,
              status: true,
              conversionGoal: 0
            }
          })
          console.log('Created new custom page:', page)
        } else {
          // Update existing page
          page = await tx.page.update({
            where: { pageId: page.pageId },
            data: {
              contentJson: content as unknown as Prisma.InputJsonValue,
              updatedAt: new Date()
            }
          })
          console.log('Updated existing custom page:', page)
        }

        // 3. Handle Sections
        await tx.section.deleteMany({
          where: { pageId: page.pageId }
        })

        const wrapper = content.pages?.[0]?.frames?.[0]?.component
        const sections = (wrapper?.components?.filter(
          comp => (comp as Section).attributes?.['data-is-section'] === 'true'
        ) || []) as Section[]

        const sectionPromises = sections.map(async (section: Section) => {
          const position = parseInt(
            section.attributes?.['data-section-position'] || '0',
            10
          )

          const sectionName =
            section.attributes?.['data-section-name'] || 'Unknown Section'
          const sectionDescription =
            section.attributes?.['data-section-description'] ||
            `Unknown Section at position ${position}`

          return tx.section.create({
            data: {
              pageId: page.pageId,
              sectionName,
              sectionDescription,
              contentJson: section as unknown as Prisma.InputJsonValue,
              status: true,
              order: position
            }
          })
        })

        await Promise.all(sectionPromises)

        return { updatedPage, page }
      },
      {
        timeout: 60000,
        maxWait: 5000
      }
    )

    return { success: true, data: result.updatedPage }
  } catch (error) {
    console.error('Error in saveCustomPage:', error)
    return { success: false, error }
  }
}

export async function getLandingPageDataById(landingPageId: string) {
  try {
    const landingPage = await prisma.landingPage.findUnique({
      where: { landingPageId },
      select: {
        landingPageId: true,
        url: true,
        name: true,
        certAttached: true,
        userDomain: true,
        userDomainPublishedAt: true,
        allocatedDomain: true,
        allocatedDomainPublishedAt: true,
        createdAt: true,
        updatedAt: true
      }
    })

    if (!landingPage) {
      return {
        success: false,
        error: 'Landing page not found'
      }
    }

    return {
      success: true,
      data: landingPage
    }
  } catch (error) {
    console.error('Error checking certificate status:', error)
    return {
      success: false,
      error: 'Failed to check certificate status'
    }
  }
}
