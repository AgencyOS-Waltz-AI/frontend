'use server'

import prisma from '@/prisma/prisma-client'
import { createClient } from '@/utils/supabase/server'
import { Prisma } from '@prisma/client'


// export const getMedia = async (agencyId: string) => {
//   try {
//     // Get all assets related to the agency through its agency users
//     // First, find all agency users for this agency
//     const agencyUsers = await prisma.agencyUser.findMany({
//       where: {
//         agencyId: agencyId
//       }
//     })

//     if (!agencyUsers || agencyUsers.length === 0) {
//       return []
//     }

//     // Get the IDs of all agency users
//     const agencyUserIds = agencyUsers.map(user => user.id)

//     if (agencyUserIds.length === 0) {
//       return []
//     }

//     try {
//       // Fetch all assets belonging to these agency users
//       // Using a raw query to avoid TypeScript errors with field names
//       const assets = await prisma.$queryRaw`
//         SELECT * FROM "Asset" 
//         WHERE "agencyUserId" IN (${Prisma.join(agencyUserIds)})
//         AND "deletedAt" IS NULL
//         ORDER BY "createdAt" DESC
//       `

//       return assets
//     } catch (queryError) {
//       console.error('Error executing raw query:', queryError)

//       // Fallback: If raw query fails, return an empty array
//       // In a production environment, you might want to implement a more robust fallback
//       return []
//     }
//   } catch (error) {
//     console.error('Error fetching media files:', error)
//     return []
//   }
// }

// export const updateEmail = async (
//   newEmail: string,
//   currentPassword: string
// ) => {
//   const supabase = createClient()
//   const redirectUrl = 'auth/callback/update-email'

//   const {
//     data: { user },
//     error: authError
//   } = await supabase.auth.getUser()

//   if (authError || !user || !user.email) {
//     return { success: false, error: 'User not authenticated' }
//   }

//   const { error: signInError } = await supabase.auth.signInWithPassword({
//     email: user.email,
//     password: currentPassword
//   })

//   if (signInError) {
//     return { success: false, error: 'Invalid password' }
//   }

//   const { error: updateError } = await supabase.auth.updateUser(
//     {
//       email: newEmail
//     },
//     { emailRedirectTo: `${process.env.NEXT_PUBLIC_DOMAIN}${redirectUrl}` }
//   )

//   if (updateError) {
//     return { success: false, error: updateError.message }
//   }

//   return { success: true, error: '' }
// }

type ExtendedLandingPage = Prisma.LandingPageGetPayload<{
  include: {
    Page: true
  }
}> & { email: string; subAccountId: string }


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
