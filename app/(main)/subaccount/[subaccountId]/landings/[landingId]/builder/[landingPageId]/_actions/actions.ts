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

// export async function saveLandingPage(landingPageId: string, content: string) {
export async function saveLandingPage(
  landingPageId: string,
  content: any
  // content: {
  //   components: any[]
  //   styles: any[]
  //   html?: string
  //   css?: string
  // }
) {
  try {
    const updatedPage = await prisma.landingPage.update({
      where: {
        landingPageId
      },
      data: {
        // content,
        content: content,
        updatedAt: new Date()
      }
    })
    return { success: true, data: updatedPage }
  } catch (error) {
    console.error('Error saving landing page:', error)
    return { success: false, error }
  }
}
