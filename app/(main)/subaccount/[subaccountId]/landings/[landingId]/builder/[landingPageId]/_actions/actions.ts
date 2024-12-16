/* eslint-disable @typescript-eslint/no-explicit-any */
// 'use server'

// import api from '@/lib/axios'

// export async function saveLandingPage(landingPageId: string, content: string) {
//   try {
//     const { data } = await api.put(`/landing-page/${landingPageId}`, {
//       content,
//       updatedAt: new Date()
//     })
//     return { success: true, data }
//   } catch (error) {
//     console.error('Error saving landing page:', error)
//     return { success: false, error }
//   }
// }

'use server'

import prisma from '@/prisma/prisma-client'
import { Prisma } from '@prisma/client'
import { landingPageService } from '@/lib/ai-generation-axios'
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
  [key: string]: unknown // Add index signature for other potential properties
}

interface SectionAttributes {
  'data-section-position'?: string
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

// Separate function to handle funnel creation
async function createFunnelForPage(
  pageId: string, // Generated UUID
  landingPageId: string,
  siteId: number,
  pageName: string
): Promise<number | null> {
  try {
    // Use the generated pageId in the API call
    const funnelResponse = await landingPageService.createFunnel({
      page_id: pageId, // Pass the UUID we generated
      landing_page_id: landingPageId,
      site_id: siteId,
      funnel_id: 0, // Initial value, will be replaced by API response
      funnel_name: pageName
    })

    // Parse the response string to number
    const funnelId = parseInt(funnelResponse, 10)
    return isNaN(funnelId) ? null : funnelId
  } catch (error) {
    console.error('Error creating funnel:', error)
    return null
  }
}

export async function saveLandingPage(
  landingPageId: string,
  content: GrapesProjectData,
  utmParams?: string | null,
  url?: string,
  editor?: any
) {
  try {
    // Start a transaction to ensure all updates are atomic
    console.log('Starting saveLandingPage with landingPageId:', landingPageId)

    const result = await prisma.$transaction(async tx => {
      // 1. Update Landing Page
      const updateData: Prisma.LandingPageUpdateInput = {
        content: content as unknown as Prisma.InputJsonValue,
        updatedAt: new Date()
      }

      if (utmParams !== undefined) {
        updateData.utmParams = utmParams
      }

      if (url) {
        updateData.url = url
      }

      const updatedPage = await tx.landingPage.update({
        where: { landingPageId },
        data: updateData
      })
      console.log('Updated landing page:', updatedPage)

      // 2. Get or Create Page with proper funnel handling
      let page = await tx.page.findFirst({
        where: {
          landingPageId,
          pageName: 'index.html'
        }
      })

      // if (!page) {
      //   page = await tx.page.create({
      //     data: {
      //       landingPageId,
      //       pageName: 'index.html',
      //       pageDescription: 'main',
      //       contentJson: content as unknown as Prisma.InputJsonValue,
      //       status: true,
      //       conversionGoal: 0
      //     }
      //   })
      // } else {
      //   page = await tx.page.update({
      //     where: { pageId: page.pageId },
      //     data: {
      //       contentJson: content as unknown as Prisma.InputJsonValue,
      //       updatedAt: new Date()
      //     }
      //   })
      // }

      // if (!page) {
      // Create funnel ID only for new pages
      console.log('Existing page found:', page)
      if (!page) {
        console.log('No existing page found, creating new page...')
        // Generate page ID first
        const pageId = uuid()
        console.log('Generated pageId:', pageId)

        // Create funnel before creating the page
        const funnelId = await createFunnelForPage(
          pageId, // Pass the generated UUID
          landingPageId,
          updatedPage.siteId,
          'index.html' // or a more descriptive name
        )
        console.log('Received funnelId from API:', funnelId)

        // Create the page with the generated IDs
        page = await tx.page.create({
          data: {
            pageId, // Use the same ID we used for funnel creation
            landingPageId,
            pageName: 'index.html',
            pageDescription: 'main',
            contentJson: content as unknown as Prisma.InputJsonValue,
            status: true,
            conversionGoal: 0,
            funnelId // Will be null if funnel creation failed
          }
        })
        console.log('Created new page:', page)
      } else if (!page.funnelId) {
        // If page exists but doesn't have a funnelId, create one
        console.log('Existing page has no funnelId, creating funnel...')
        const funnelId = await createFunnelForPage(
          page.pageId,
          landingPageId,
          updatedPage.siteId,
          'index.html'
        )
        console.log('Received funnelId for existing page:', funnelId)

        // Update the page with the new funnelId
        page = await tx.page.update({
          where: { pageId: page.pageId },
          data: {
            funnelId,
            contentJson: content as unknown as Prisma.InputJsonValue,
            updatedAt: new Date()
          }
        })
        console.log('Updated existing page with funnelId:', page)
      } else {
        // Update existing page that already has a funnelId
        page = await tx.page.update({
          where: { pageId: page.pageId },
          data: {
            contentJson: content as unknown as Prisma.InputJsonValue,
            updatedAt: new Date()
          }
        })
        console.log('Updated existing page:', page)
      }

      // 3. Handle Sections - First delete existing sections
      await tx.section.deleteMany({
        where: { pageId: page.pageId }
      })

      // Get top-level sections from content with proper typing
      const wrapper = content.pages?.[0]?.frames?.[0]?.component
      const sections = (wrapper?.components?.filter(
        comp => (comp as Section).attributes?.['data-is-section'] === 'true'
      ) || []) as Section[]

      // Create new sections with proper typing
      const sectionPromises = sections.map(async (section: Section) => {
        const position = parseInt(
          section.attributes?.['data-section-position'] || '0',
          10
        )
        const blockId = section.attributes?.['data-block-id']

        // Get block information from GrapesJS block manager
        let sectionName = 'Unknown Section'
        let sectionDescription = ''

        if (editor && blockId) {
          const block = editor.Blocks.get(blockId)
          if (block) {
            sectionName =
              block.get('label') || section.tagName || 'Unknown Section'
            sectionDescription =
              block.get('description') ||
              `${sectionName} at position ${position}`
          }
        } else {
          // Fallback to tagName if block info not available
          sectionName = section.tagName || 'Unknown Section'
          sectionDescription = `${sectionName} at position ${position}`
        }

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
    })

    return { success: true, data: result.updatedPage }
  } catch (error) {
    console.error('Error in saveLandingPage:', error)
    return { success: false, error }
  }
}

export async function markLandingPageAsEnhanced(landingPageId: string) {
  try {
    const updatedPage = await prisma.landingPage.update({
      where: {
        landingPageId
      },
      data: {
        aiEnhanced: true
      }
    })
    return { success: true, data: updatedPage }
  } catch (error) {
    console.error('Error updating landing page AI status:', error)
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
