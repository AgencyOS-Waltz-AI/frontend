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
  [key: string]: unknown // Add index signature for other potential properties
}

interface SectionAttributes {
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
  content: GrapesProjectData,
  utmParams?: string | null,
  url?: string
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

      if (!page) {
        console.log('No existing page found, creating new page...')
        // Generate page ID first
        const pageId = uuid()
        console.log('Generated pageId:', pageId)

        // Create the page with default funnelId of -1
        page = await tx.page.create({
          data: {
            pageId, // Use the same ID we used for funnel creation
            funnelId, // Set default funnelId to -1
            landingPageId,
            pageName: 'index.html',
            pageDescription: 'main',
            contentJson: content as unknown as Prisma.InputJsonValue,
            status: true,
            conversionGoal: 0
          }
        })
        console.log('Created new page:', page)
      } else {
        // Update existing page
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

        // Ensure we have string values for required fields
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
