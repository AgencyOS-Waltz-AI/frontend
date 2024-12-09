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

export async function saveLandingPage(
  landingPageId: string,
  content: GrapesProjectData,
  utmParams?: string | null
) {
  try {
    console.log('Saving landing page:', {
      landingPageId,
      utmParams,
      hasContent: !!content
    })

    // Prepare the update data
    const updateData: Prisma.LandingPageUpdateInput = {
      content: content as Prisma.InputJsonValue,
      updatedAt: new Date()
    }

    // Only include utmParams if it's provided
    if (utmParams !== undefined) {
      updateData.utmParams = utmParams
    }

    const updatedPage = await prisma.landingPage.update({
      where: {
        landingPageId
      },
      data: updateData
    })

    console.log('Updated landing page:', {
      id: updatedPage.landingPageId,
      utmParams: updatedPage.utmParams
    })

    return { success: true, data: updatedPage }
  } catch (error) {
    console.error('Error saving landing page:', error)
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
