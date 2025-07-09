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
  // 'data-tag-name'?: string
  tagName?: string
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
    // console.log('============== saveLandingPage =============')
    const wrapper = content.pages?.[0]?.frames?.[0]?.component
    const sections = (wrapper?.components?.filter(comp => {
      const section = comp as Section
      const attrs = section.attributes || {}
      // console.log('attributes', attrs)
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
        // console.log(updateData, 'conten')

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
              funnelId, // Default value for funnelId
              // aiContentJson: {},
              // aiEnhanced: false,
              // siteHsrId: -1
              tagName: 'index.html Page' // Add tagName as pageName + " Page"
            },
            include: {
              Section: true
            }
          })
        } else {
          // console.log('===== page.update ====', page.pageId)
          // Update existing page with new content
          page = await tx.page.update({
            where: { pageId: page.pageId },
            data: {
              contentJson: content as unknown as Prisma.InputJsonValue,
              updatedAt: new Date(),
              tagName: `${page.pageName} Page` // Update tagName as pageName + " Page"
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

        // console.log('Deleted sections:', sectionIdsToDelete)

        // Create or update sections
        const sectionPromises = sections.map(async (section: Section) => {
          const attributes = section.attributes || {}
          // console.log('attributes', attributes)
          const isWhoopGoSection =
            attributes['data-section-name']?.startsWith('whoopgo-')
          const isSaasGoSection =
            attributes['data-section-name']?.startsWith('saas-')
          const position = parseInt(
            attributes['data-section-position'] || '0',
            10
          )

          // Ensure we have string values for required fields
          const sectionId = attributes?.['data-section-id'] || uuid()
          let sectionName, sectionDescription, tagName

          if (isWhoopGoSection || isSaasGoSection) {
            // Preserve WhoopGo section names and descriptions
            sectionName = attributes['data-section-name']
            sectionDescription =
              attributes['data-section-description'] || `${sectionName} section`
            tagName = sectionName
          } else {
            // Handle table sections
            if (section.type === 'table') {
              sectionName = 'Table Section'
              sectionDescription = 'Table layout section'
              tagName = 'Table Section'
            } else {
              // Original handling for non-WhoopGo sections
              const typeBasedName = section.type
              const tagBasedName = section.tagName
                ? `${section.tagName.charAt(0).toUpperCase() + section.tagName.slice(1)} Section ${position}`
                : `${typeBasedName} ${position}`

              sectionName =
                attributes['data-section-name'] || tagBasedName || typeBasedName
              sectionDescription =
                attributes['data-section-description'] ||
                `${typeBasedName} at position ${position}`

              // Set tagName based on various conditions
              tagName =
                attributes['data-section-name'] || // Use data-section-name as tagName if available
                attributes['tagName'] || // Fallback to existing tagName
                (attributes['data-block-id'] === 'column1'
                  ? '100% Width Column'
                  : attributes['data-block-id'] === 'column2'
                    ? 'Two Equal Columns'
                    : attributes['data-block-id'] === 'column3'
                      ? 'Three Equal Columns'
                      : attributes['data-block-id'] === 'column3-7'
                        ? 'Asymmetric Columns (30/70)'
                        : attributes['data-block-id'] === 'table'
                          ? 'Layout Section' // New fallback for table sections
                          : sectionName) // Use sectionName as final fallback
            }
          }

          return tx.section.upsert({
            where: { sectionId },
            update: {
              sectionName,
              sectionDescription,
              contentJson: section as unknown as Prisma.InputJsonValue,
              status: true,
              order: position,
              tagName // Always include tagName in update
            },
            create: {
              sectionId,
              pageId: page.pageId,
              sectionName: sectionName || 'Default Section',
              sectionDescription,
              contentJson: section as unknown as Prisma.InputJsonValue,
              status: true,
              order: position,
              tagName // Always include tagName in create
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

//alternative approach if we would use templates with div wrapper
// export async function saveLandingPage(
//   landingPageId: string,
//   pageId: string,
//   content: GrapesProjectData,
//   utmParams?: string | null,
//   url?: string
// ) {
//   try {
//     const wrapper = content.pages?.[0]?.frames?.[0]?.component;
//     let sectionsContainer = wrapper;

//     // If the wrapper has only one child and it's a div, use that div as the sections container
//     if (wrapper?.components?.length === 1 && wrapper.components[0].tagName === 'div') {
//       sectionsContainer = wrapper.components[0];
//     }

//     const sections = (sectionsContainer?.components?.filter(comp => {
//       const section = comp as Section;
//       const attrs = section.attributes || {};
//       return attrs['data-is-section'] === 'true';
//     }) || []) as Section[];

//     // Optional: Log the number of sections found for debugging
//     console.log('Found sections:', sections.length);

//     const newSectionIds = sections.map(
//       section => section.attributes?.['data-section-id']
//     );

//     const result = await prisma.$transaction(
//       async tx => {
//         // ... (rest of the transaction logic remains unchanged)
//       },
//       {
//         timeout: 60000,
//         maxWait: 5000
//       }
//     );

//     return { success: true, data: result.updatedPage };
//   } catch (error) {
//     console.error('Error in saveLandingPage:', error);
//     return { success: false, error };
//   }
// }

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
  subDomain?: string,
  pageId?: string
) {
  try {
    // console.log('====== pageId =======', pageId)
    if (pageId) {
      // console.log('=== yes page id ===')
      const existingPage = await prisma.page.findFirst({
        where: {
          landingPageId,
          pagePath: pageName
        }
      })

      if (existingPage && existingPage?.pageId !== pageId) {
        return {
          success: false,
          error: `A similar route for this domain already exists.`
        }
      } else {
        const updatedPage = await prisma.page.update({
          where: { pageId },
          data: {
            pagePath: pageName,
            updatedAt: new Date()
          }
        })

        return { success: true, data: updatedPage }
      }
    }

    if (!pageId) {
      // console.log('=== no page id ===')
      const result = await prisma.$transaction(
        async tx => {
          // 1. Update Landing Page
          const updateData: Prisma.LandingPageUpdateInput = {
            // content: content as unknown as Prisma.InputJsonValue,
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
          // let page = await tx.page.findFirst({
          //   where: {
          //     landingPageId,
          //     pageName
          //   }
          // })

          // if (!page) {
          // Create new page if it doesn't exist
          const pageId = uuid()
          const page = await tx.page.create({
            data: {
              pageId,
              funnelId,
              landingPageId,
              pageName,
              pageDescription: `Custom page - ${pageName}`,
              contentJson: content as unknown as Prisma.InputJsonValue,
              status: true,
              conversionGoal: 0,
              tagName: `${pageName} Page` // Add tagName for custom page
            }
          })
          // console.log('Created new custom page:', page)
          // } else {
          //   // Update existing page
          //   page = await tx.page.update({
          //     where: { pageId: page.pageId },
          //     data: {
          //       contentJson: content as unknown as Prisma.InputJsonValue,
          //       updatedAt: new Date()
          //     }
          //   })
          //   console.log('Updated existing custom page:', page)
          // }

          // 3. Handle Sections
          // await tx.section.deleteMany({
          //   where: { pageId: page.pageId }
          // })

          const wrapper = content.pages?.[0]?.frames?.[0]?.component
          const sections = (wrapper?.components?.filter(
            comp => (comp as Section).attributes?.['data-is-section'] === 'true'
          ) || []) as Section[]

          const sectionPromises = sections.map(async (section: Section) => {
            // console.log('section', section)
            const position = parseInt(
              section.attributes?.['data-section-position'] || '0',
              10
            )

            const sectionName =
              section.attributes?.['data-section-name'] || 'Unknown Section'
            const sectionDescription =
              section.attributes?.['data-section-description'] ||
              `Unknown Section at position ${position}`

            // Set tagName based on various conditions, ensuring it matches data-section-name when present
            const tagName =
              section.attributes?.['data-section-name'] || // Use data-section-name as tagName if available
              section.attributes?.['tagName'] || // Fallback to existing tagName
              (section.attributes?.['data-block-id'] === 'column1'
                ? '100% Width Column'
                : section.attributes?.['data-block-id'] === 'column2'
                  ? 'Two Equal Columns'
                  : section.attributes?.['data-block-id'] === 'column3'
                    ? 'Three Equal Columns'
                    : section.attributes?.['data-block-id'] === 'column3-7'
                      ? 'Asymmetric Columns (30/70)'
                      : section.attributes?.['data-block-id'] === 'table'
                        ? 'Layout Section' // New fallback for table sections
                        : sectionName) // Use sectionName as final fallback

            return tx.section.create({
              data: {
                pageId: page.pageId,
                sectionName,
                sectionDescription,
                contentJson: section as unknown as Prisma.InputJsonValue,
                status: true,
                order: position,
                tagName // Always include tagName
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

      return { success: true, data: result.updatedPage, page: result.page }
    }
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

export async function getAllPagesByLandingId(landingPageId: string) {
  try {
    const pages = await prisma.page.findMany({
      where: {
        landingPageId
      },
      select: {
        pageId: true,
        pageName: true,
        pageDescription: true,
        status: true,
        contentJson: true,
        createdAt: true,
        updatedAt: true,
        landingPageId: true,
        siteHsrId: true,
        funnelId: true,
        pagePath: true,
        tagName: true,
        publishedStatus: true,
        pageContext: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    if (!pages || pages.length === 0) {
      return {
        success: false,
        error: 'No pages found for this landing page'
      }
    }

    return {
      success: true,
      data: pages
    }
  } catch (error) {
    console.error('Error fetching pages:', error)
    return {
      success: false,
      error: 'Failed to fetch pages'
    }
  }
}

export async function deletePage(pageId: string) {
  try {
    const page = await prisma.page.findUnique({
      where: { pageId },
      include: {
        Section: true
      }
    })

    if (!page) {
      return {
        success: false,
        error: 'Page not found'
      }
    }

    // Use transaction to ensure all operations complete or none do
    await prisma.$transaction(async tx => {
      // First delete all sections associated with the page
      await tx.section.deleteMany({
        where: {
          pageId: page.pageId
        }
      })

      // Then delete the page
      await tx.page.delete({
        where: {
          pageId: page.pageId
        }
      })
    })

    return {
      success: true,
      message: 'Page deleted successfully'
    }
  } catch (error) {
    console.error('Error deleting page:', error)
    return {
      success: false,
      error: 'Failed to delete page'
    }
  }
}

export async function updatePageName(pageId: string, newName: string) {
  try {
    const page = await prisma.page.findUnique({
      where: { pageId }
    })

    if (!page) {
      return {
        success: false,
        error: 'Page not found'
      }
    }

    const updatedPage = await prisma.page.update({
      where: { pageId },
      data: {
        pageName: newName,
        tagName: `${newName} Page`,
        updatedAt: new Date()
      }
    })

    return {
      success: true,
      data: updatedPage
    }
  } catch (error) {
    console.error('Error updating page name:', error)
    return {
      success: false,
      error: 'Failed to update page name'
    }
  }
}

export async function getPageDataById(pageId: string) {
  try {
    const pageData = await prisma.page.findUnique({
      where: { pageId },
      select: {
        pageId: true,
        pageName: true,
        pageDescription: true,
        status: true,
        contentJson: true,
        createdAt: true,
        updatedAt: true,
        landingPageId: true,
        siteHsrId: true,
        funnelId: true,
        pagePath: true,
        tagName: true
      }
    })

    if (!pageData) {
      return {
        success: false,
        error: ' page not found'
      }
    }

    return {
      success: true,
      data: pageData
    }
  } catch (error) {
    console.error('Error getting page:', error)
    return {
      success: false,
      error: 'Error in getting page'
    }
  }
}

export async function duplicatePage(pageId: string) {
  try {
    const originalPage = await prisma.page.findUnique({
      where: { pageId },
      include: { Section: true }
    })

    if (!originalPage) {
      return { success: false, error: 'Original page not found' }
    }

    const newPageId = uuid()

    const result = await prisma.$transaction(
      async tx => {
        const duplicatedPage = await tx.page.create({
          data: {
            pageId: newPageId,
            pageName: `${originalPage?.pageName} (Copy)`,
            pageDescription: `${originalPage?.pageDescription}`,
            contentJson:
              originalPage?.contentJson as unknown as Prisma.InputJsonValue,
            status: originalPage?.status,
            landingPageId: originalPage?.landingPageId,
            conversionGoal: originalPage?.conversionGoal,
            tagName: `${originalPage?.pageName} (Copy) Page` // Add tagName for duplicated page
          }
        })

        if (originalPage.Section?.length > 0) {
          await Promise.all(
            originalPage.Section.map(section =>
              tx.section.create({
                data: {
                  pageId: newPageId,
                  sectionName: section?.sectionName,
                  sectionDescription: section?.sectionDescription,
                  contentJson:
                    section?.contentJson as unknown as Prisma.InputJsonValue,
                  status: section?.status,
                  order: section?.order,
                  tagName: section?.tagName // Preserve tagName when duplicating
                }
              })
            )
          )
        }

        return duplicatedPage
      },
      {
        timeout: 60000,
        maxWait: 10000
      }
    )

    return { success: true, data: result }
  } catch (error) {
    console.error('Error duplicating page:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to duplicate page'
    }
  }
}
