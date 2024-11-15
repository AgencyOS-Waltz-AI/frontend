'use server'

import prisma from '@/prisma/prisma-client'

export async function saveLandingPage(landingPageId: string, content: string) {
  try {
    const updatedPage = await prisma.landingPage.update({
      where: {
        landingPageId
      },
      data: {
        content,
        updatedAt: new Date()
      }
    })
    return { success: true, data: updatedPage }
  } catch (error) {
    console.error(`Error saving landing page ${landingPageId}:`, error)
    return { success: false, error: 'Could not save the landing page data.' }
  }
}
