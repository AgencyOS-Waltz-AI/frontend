'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient, createAdminClient } from '@/utils/supabase/server'
import { createClient as createSupabaseClient } from '@supabase/supabase-js'
import prisma from '@/prisma/prisma-client'
import { Provider } from '@supabase/supabase-js'
import {
  DEFAULT_AGENCY_ID,
  DEFAULT_SUBACCOUNT_ID,
  DEFAULT_LANDING_ID
} from '@/utils/constants'
import { v4 } from 'uuid'
import {
  createAgencyFolder,
  createStripeCustomer
  // provisionDomain
} from '@/lib/services'
import { RoleName } from '@prisma/client'
import { encryptEmail } from '@/utils/encryption'
import { v4 as uuidv4 } from 'uuid'

interface PasswordUpdateBody {
  password: string
  accessToken: string
  refreshToken: string
}

export async function emailLogin(formData: FormData, withOtp: boolean = false) {
  const supabase = createClient()

  // Passing data from our login form directly to Supabase for authentication
  const email = formData.get('email') as string
  const data = {
    email: email,
    password: formData.get('password') as string // Only for email login, not saved to Prisma
  }

  const { error } = withOtp
    ? await supabase.auth.signInWithOtp({ email })
    : await supabase.auth.signInWithPassword(data)
  if (error) {
    return { success: false, error: error.message }
  }

  const user = await prisma.user.findUnique({
    where: { email },
    include: {
      AgencyUser: {
        include: {
          Permissions: true
        }
      }
    }
  })

  if (!user) {
    return { success: false, error: 'User not found. Please sign up first.' }
  }

  let subaccountId = DEFAULT_SUBACCOUNT_ID
  let landingId = DEFAULT_LANDING_ID

  // Safely check if user, AgencyUser, and Permissions exist and have data
  if (
    user &&
    user.AgencyUser &&
    user.AgencyUser.Permissions &&
    user.AgencyUser.Permissions.length > 0
  ) {
    subaccountId = user.AgencyUser.Permissions[0].subAccountId
    const landing = await prisma.landing.findFirst({
      where: { subAccountId: subaccountId }
    })
    if (landing) {
      landingId = landing.id
    }
  }

  const redirectUrl = `/subaccount/${subaccountId}/landings/${landingId}/landings`
  revalidatePath('/')
  redirect(redirectUrl)
}

export async function emailLoginTemp(email: string, password: string) {
  const supabase = createClient()

  const data = {
    email: email,
    password: password
  }

  const { error } = await supabase.auth.signInWithPassword(data)
  if (error) {
    return { success: false, error: error.message }
  }

  const user = await prisma.user.findUnique({
    where: { email },
    select: {
      Agency: {
        select: { SubAccount: true }
      }
    }
  })

  const subAccount = user?.Agency?.SubAccount
  return subAccount
}

export async function signup(formData: FormData) {
  const supabase = createClient()

  // Passing data from our signup form directly to Supabase for authentication
  const isInvitedUser = formData.get('isInvitedUser') === 'true'
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  const { error, data } = await supabase.auth.signUp({ email, password })
  if (error) {
    return { success: false, error: error.message }
  }

  if (!data.user) {
    return {
      success: false,
      error:
        'An unexpected error occurred while creating a user. Please try again later.'
    }
  }

  try {
    const supabaseUserId = data.user.id

    if (isInvitedUser) {
      await prisma.$transaction(async tx => {
        const createdUser = await tx.user.create({
          data: {
            email,
            userId: supabaseUserId,
            agencyId: formData.get('agencyId') as string,
            agreeToTerms: formData.get('agreeToTerms') === 'true',
            companyName: formData.get('companyName') as string,
            industry: formData.get('industry') as string,
            numOfEmployees: formData.get('employees') as string,
            roleName: 'SUBACCOUNT_USER' as RoleName
          }
        })

        if (!createdUser) {
          throw new Error('Failed to create user')
        }

        const createdAgencyUser = await tx.agencyUser.create({
          data: {
            id: uuidv4(),
            userId: supabaseUserId,
            agencyId: formData.get('agencyId') as string,
            roleName: 'SUBACCOUNT_USER' as RoleName,
            updatedAt: new Date()
          }
        })
        if (!createdAgencyUser) {
          throw new Error('Failed to create AgencyUser record')
        }

        // If user creation successful, update invitation status
        const updatedInvitation = await tx.invitation.update({
          where: { email },
          data: { status: 'ACCEPTED' }
        })

        if (!updatedInvitation) {
          throw new Error('Failed to update invitation status')
        }
      })
    } else {
      const email = formData.get('email') as string
      let baseAgencyName = email.split('@')[0]
      baseAgencyName =
        baseAgencyName.charAt(0).toUpperCase() + baseAgencyName.slice(1)
      let agencyName = baseAgencyName
      const existingAgency = await prisma.agency.findFirst({
        where: { name: agencyName }
      })
      if (existingAgency) {
        const randomId = Math.random().toString(36).substring(2, 5)
        agencyName = `${baseAgencyName}-${randomId}`
      }
      const agencyId = v4()
      await prisma.$transaction(async tx => {
        await tx.agency.create({
          data: {
            id: agencyId,
            address: '',
            city: '',
            companyEmail: '',
            companyPhone: '',
            agencyLogo: '',
            country: '',
            name: (formData.get('companyName') as string) || agencyName,
            state: '',
            zipCode: '',
            SubAccount: {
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
                zipCode: ''
              }
            }
          }
        })
        const createdUser = await tx.user.create({
          data: {
            email: formData.get('email') as string,
            userId: supabaseUserId,
            agencyId,
            agreeToTerms: formData.get('agreeToTerms') === 'true',
            companyName: formData.get('companyName') as string,
            industry: formData.get('industry') as string,
            numOfEmployees: formData.get('employees') as string,
            aiUsageIntent: (formData.getAll('aiUsageIntent') as string[]) || [],
            businessRole: formData.get('businessRole') as string,
            firstName: formData.get('firstName') as string,
            lastName: formData.get('lastName') as string,
            roleName: 'AGENCY_OWNER' as RoleName
          }
        })

        if (!createdUser) {
          throw new Error('Failed to create user')
        }

        const createdAgencyUser = await tx.agencyUser.create({
          data: {
            id: uuidv4(),
            userId: supabaseUserId,
            agencyId,
            roleName: 'AGENCY_OWNER' as RoleName,
            updatedAt: new Date()
          }
        })

        if (!createdAgencyUser) {
          throw new Error('Failed to create AgencyUser record')
        }
      })
    }

    return {
      success: true,
      agencyId: isInvitedUser ? formData.get('agencyId') : undefined
    }
  } catch (error) {
    console.error(error)
    return { success: false, error }
  }
}

export async function signOut() {
  const supabase = createClient()
  await supabase.auth.signOut()
  redirect('/agency/signin')
}

export async function checkEmail(formData: FormData) {
  const data = {
    email: formData.get('email') as string
  }

  const user = await prisma.user.findUnique({
    where: {
      email: data.email
    }
  })

  if (user) {
    return {
      success: false,
      error: 'Email is already associated with an existing account'
    }
  }

  return { success: true }
}

export async function verifySignUpOTP(email: string, token: string) {
  const supabase = createClient()

  try {
    // console.log('Verifying OTP for email:', email)

    const result = await supabase.auth.verifyOtp({
      email,
      token,
      type: 'email'
    })

    if (result.error) {
      console.error('OTP Verification Error:', result.error.message)
      return { success: false, error: result.error.message }
    }

    // Correctly accessing the session from the data object
    if (!result.data.session) {
      console.error('No session returned after OTP verification')
      return {
        success: false,
        error: 'No session was created. OTP verification failed.'
      }
    }

    // console.log('OTP verified, fetching user details...')

    // Set the session
    const { error: sessionError } = await supabase.auth.setSession({
      access_token: result.data.session.access_token,
      refresh_token: result.data.session.refresh_token
    })

    if (sessionError) {
      return { success: false, error: sessionError.message }
    }

    const user = await prisma.user.findUnique({
      where: { email },
      select: {
        agencyId: true,
        userId: true,
        roleName: true,
        Agency: {
          select: { id: true }
        },
        AgencyUser: {
          include: {
            Permissions: true
          }
        }
      }
    })

    if (!user) {
      console.error('User not found after successful OTP verification')
      return {
        success: false,
        error: 'User not found. Please sign up.'
      }
    }

    if (user.roleName === 'AGENCY_OWNER' && user.Agency?.id) {
      try {
        const createFolderResponse = await createAgencyFolder(user.Agency.id)

        // uncomment when need to allow user wihout payment
        // // Add domain provisioning for new agencies
        // if (user.AgencyUser && user.AgencyUser.id) {
        //   try {
        //     const domainResponse = await provisionDomain({
        //       agency_id: user.Agency.id,
        //       agency_user_id: user.userId
        //     })

        //     console.log('Domain provisioning started successfully:', domainResponse)
        //   } catch (domainError) {
        //     console.error('Error provisioning domain:', domainError)
        //     // Don't fail the signup process if domain provisioning fails
        //   }
        // }
        // console.log('createFolderResponse==>', createFolderResponse)
      } catch (folderError) {
        console.error('Error creating folder:', folderError)
      }
    }

    const stripeCustomer = await createStripeCustomer(user?.userId, email)
    if (!stripeCustomer) {
      throw new Error('Failed to create Stripe customer')
    }

    // Determine subaccountId and landingId
    let subaccountId = DEFAULT_SUBACCOUNT_ID
    if (
      user.AgencyUser &&
      user.AgencyUser.Permissions &&
      user.AgencyUser.Permissions.length > 0
    ) {
      subaccountId = user.AgencyUser.Permissions[0].subAccountId
    }

    // Get landing ID
    let landingId = DEFAULT_LANDING_ID
    const landing = await prisma.landing.findFirst({
      where: { subAccountId: subaccountId },
      select: { id: true }
    })
    if (landing) {
      landingId = landing.id
    }

    // console.log('User found, redirecting to dashboard...')
    const agencyId = user.agencyId || DEFAULT_AGENCY_ID
    revalidatePath('/')

    return {
      success: true,
      agencyId,
      subaccountId,
      landingId,
      session: {
        access_token: result.data.session.access_token,
        refresh_token: result.data.session.refresh_token
      }
    }
  } catch (error) {
    console.error('Error in verifySignUpOTP:', error)
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : 'An unexpected error occurred during OTP verification'
    }
  }
}

// Assuming the type definitions for the session and user are not properly inferred, you can define them explicitly
interface UserSession {
  user?: {
    email: string
  }
}

interface InviteMemberData {
  emails: { id: number; email: string }[]
}

export async function signInWithPlatform(platform: Provider) {
  const supabase = createClient()
  const { data, error } = (await supabase.auth.signInWithOAuth({
    provider: platform,
    options: {
      redirectTo: process.env.NEXT_PUBLIC_REDIRECT_URL
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  })) as { data?: { session?: UserSession; url?: string }; error?: any } // Updated typecast here

  if (error) {
    console.error(error)
    return
  }

  if (data && data.session?.user) {
    // Now TypeScript knows `user` is possibly there
    const email = data.session.user.email
    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        AgencyUser: {
          include: {
            Permissions: true
          }
        }
      }
    })

    let subaccountId = DEFAULT_SUBACCOUNT_ID
    let landingId = DEFAULT_LANDING_ID

    // Safely check if user, AgencyUser, and Permissions exist and have data
    if (
      user &&
      user.AgencyUser &&
      user.AgencyUser.Permissions &&
      user.AgencyUser.Permissions.length > 0
    ) {
      subaccountId = user.AgencyUser.Permissions[0].subAccountId
      const landing = await prisma.landing.findFirst({
        where: { subAccountId: subaccountId }
      })
      if (landing) {
        landingId = landing.id
      }
    }

    const redirectUrl = `/subaccount/${subaccountId}/landings/${landingId}/landings`
    redirect(redirectUrl)
  } else if (data?.url) {
    redirect(data.url) // Now TypeScript recognizes `url`
  }
}

export const sendResetPasswordEmail = async (email: string) => {
  try {
    const supabase = createSupabaseClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )
    const user = await prisma.user.findUnique({
      where: { email },
      select: { userId: true }
    })

    if (!user) {
      return { success: false, message: 'User not found.' }
    }

    // const resetPasswordCode = Math.floor(100000 + Math.random() * 900000).toString();
    // await prisma.user.update({
    //   where: { email },
    //   data: {
    //     resetPasswordCode: Math.floor(100000 + Math.random() * 900000).toString(),
    //     isResetPasswordCodeExpired: false
    //   }
    // });

    const redirectTo = `${process.env.NEXT_PUBLIC_DOMAIN}/agency/reset-password`
    const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo
    })
    // console.log('resetPasswordForEmail data', data)

    if (error) {
      return { success: false, message: error.message }
    }

    return {
      success: true,
      message: 'Reset password link sent to your email successfully!'
    }
  } catch (err) {
    console.error('Unexpected error:', err)
    return { success: false, message: 'An unexpected error occurred.' }
  }
}

export const updatePassword = async (body: PasswordUpdateBody) => {
  const supabase = createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  const { password, accessToken, refreshToken } = body

  try {
    // Ensure the user is authenticated by setting the session
    const { error: sessionError } = await supabase.auth.setSession({
      access_token: accessToken,
      refresh_token: refreshToken
    })

    if (sessionError) {
      console.error({ sessionError })
      return { success: false, message: sessionError.message }
    }

    // Update the user's password
    const { error: updateError } = await supabase.auth.updateUser({
      password
    })

    if (updateError) {
      console.error({ updateError })
      return { success: false, message: updateError.message }
    }

    // Return success response if the password is updated successfully
    return { success: true, message: 'Password updated successfully' }
  } catch (error) {
    // Handle any unexpected errors
    console.error({ error })
    return {
      success: false,
      message:
        error instanceof Error ? error.message : 'An unknown error occurred'
    }
  }
}

export async function getUser(email: string) {
  const supabase = createClient()

  try {
    const {
      data: { user: authUser }
    } = await supabase.auth.getUser()

    if (!authUser) {
      return { success: false, message: 'Not authenticated' }
    }

    const user = await prisma.user.findUnique({
      where: { email }
    })

    if (!user) {
      return { success: false, message: 'User not found' }
    }

    return { success: true, data: user }
  } catch (error) {
    console.error('Error fetching user:', error)
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Failed to fetch user'
    }
  }
}

export async function resendOTP(email: string) {
  const supabase = createClient()

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      shouldCreateUser: false // This prevents creating a new user
    }
  })

  if (error) {
    return { success: false, error: error.message }
  }

  return { success: true, message: 'OTP sent successfully' }
}

export async function inviteTeamMembers(
  data: InviteMemberData,
  agencyId: string
) {
  try {
    const supabase = createSupabaseClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SECRET_KEY!
    )

    const user = await prisma.user.findFirst({
      where: { agencyId },
      select: {
        agencyId: true,
        AgencyUser: {
          include: {
            Permissions: true
          }
        }
      }
    })

    if (!user) {
      return { success: false, error: 'Not authenticated' }
    }

    if (!user?.agencyId) {
      return { success: false, error: 'Agency ID not found' }
    }

    const existingInvitations = await prisma.invitation.findMany({
      where: {
        email: {
          in: data.emails.map(e => e.email)
        }
      }
    })

    if (existingInvitations.length > 0) {
      return {
        success: false,
        error: 'Some users have already been invited',
        failedInvites: existingInvitations.map(inv => ({
          success: false,
          email: inv.email,
          error: 'User has already been invited'
        }))
      }
    }

    const existingUsers = await prisma.user.findMany({
      where: {
        email: {
          in: data.emails.map(e => e.email)
        }
      }
    })

    if (existingUsers.length > 0) {
      return {
        success: false,
        error: 'Some users already exist in the system',
        failedInvites: existingUsers.map(u => ({
          success: false,
          email: u.email,
          error: 'User already exists in the system'
        }))
      }
    }

    const invitations = await Promise.all(
      data.emails.map(async ({ email }) => {
        try {
          await prisma.$transaction(
            async tx => {
              return await tx.invitation.create({
                data: {
                  email,
                  agencyId: user.agencyId as string,
                  status: 'PENDING',
                  roleName: 'SUBACCOUNT_USER'
                }
              })
            },
            {
              timeout: 10000,
              maxWait: 5000
            }
          )

          const { iv, content } = encryptEmail(email)

          const encryptedEmailParam = encodeURIComponent(
            JSON.stringify({ iv, content })
          )

          const { error: inviteError } =
            await supabase.auth.admin.inviteUserByEmail(email, {
              data: {
                email_hash: encryptedEmailParam
              }
            })

          if (inviteError) {
            return {
              success: false,
              email,
              error: inviteError.message
            }
          }

          return { success: true, email }
        } catch (error) {
          console.error(`Error inviting ${email}:`, error)
          return { success: false, email, error }
        }
      })
    )

    const failedInvites = invitations.filter(invite => !invite.success)
    if (failedInvites.length > 0) {
      return {
        success: false,
        error: 'Some invitations failed to send',
        failedInvites
      }
    }

    // Determine subaccountId and landingId
    let subaccountId = DEFAULT_SUBACCOUNT_ID
    if (
      user.AgencyUser &&
      user.AgencyUser.Permissions &&
      user.AgencyUser.Permissions.length > 0
    ) {
      subaccountId = user.AgencyUser.Permissions[0].subAccountId
    }

    // Get landing ID
    let landingId = DEFAULT_LANDING_ID
    const landing = await prisma.landing.findFirst({
      where: { subAccountId: subaccountId },
      select: { id: true }
    })
    if (landing) {
      landingId = landing.id
    }

    return {
      success: true,
      agencyId: user.agencyId,
      subaccountId,
      landingId
    }
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : 'Failed to send invitations'
    }
  }
}

export async function checkInvitation(email: string) {
  try {
    const invitation = await prisma.invitation.findUnique({
      where: { email }
    })

    if (!invitation) {
      return { success: false }
    }

    const userAgency = await prisma.user.findFirst({
      where: { agencyId: invitation.agencyId }
    })

    if (!userAgency) {
      return { success: false, error: 'Not authenticated' }
    }

    if (!userAgency?.agencyId) {
      return { success: false, error: 'Agency ID not found' }
    }

    return {
      success: true,
      data: {
        agencyId: userAgency.agencyId,
        companyName: userAgency.companyName,
        industry: userAgency.industry,
        employees: userAgency.numOfEmployees
      }
    }
  } catch (error) {
    console.error('Error checking invitation:', error)
    return { success: false }
  }
}

export async function getCurrentUser() {
  try {
    const supabase = createClient()

    // Get current session user
    const {
      data: { user: authUser },
      error: authError
    } = await supabase.auth.getUser()

    if (authError || !authUser) {
      return {
        success: false,
        error: authError?.message || 'Not authenticated'
      }
    }

    const user = await prisma.user.findUnique({
      where: {
        email: authUser.email
      },
      include: {
        AgencyUser: {
          select: {
            id: true,
            userId: true,
            agencyId: true
          }
        },
        Agency: {
          select: {
            id: true,
            name: true,
            AgencyUser: {
              select: {
                id: true,
                agencyId: true,
                userId: true,
                roleName: true
              }
            }
          }
        }
      }
    })

    if (!user) {
      return {
        success: false,
        error: 'User not found in database'
      }
    }

    const data = {
      ...user,
      authUser // Include Supabase auth data if needed
    }

    // console.log('current user data', data)

    return {
      success: true,
      data: {
        ...user,
        authUser // Include Supabase auth data if needed
      }
    }
  } catch (error) {
    console.error('Error getting current user:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to get user data'
    }
  }
}

export const getAgencyUser = async () => {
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
    agencyUserId: agencyUser,
    error: ''
  }
}

//use this without agencyuser table
// export async function deleteUser(email: string, deletionReason: string) {
//   try {
//     console.log(`Attempting to delete user with email: ${email}`)
//     const supabase = createClient()
//     let userToDelete
//     if (email) {
//       userToDelete = await prisma.user.findUnique({
//         where: { email }
//       })
//       if (!userToDelete) {
//         console.log(`User with email ${email} not found.`)
//         return { success: false, message: 'User not found' }
//       }
//       console.log(`User found with email: ${email}`)
//     } else {
//       const {
//         data: { user: authUser }
//       } = await supabase.auth.getUser()
//       if (!authUser) {
//         console.log('Not authenticated')
//         return { success: false, message: 'Not authenticated' }
//       }
//       userToDelete = await prisma.user.findUnique({
//         where: { userId: authUser.id }
//       })
//       if (!userToDelete) {
//         console.log(`User with userId ${authUser.id} not found.`)
//         return { success: false, message: 'User not found' }
//       }
//       console.log(`User found with userId: ${authUser.id}`)
//     }

//     await prisma.accountDeletionLog.create({
//       data: {
//         userEmail: email,
//         reason: deletionReason
//       }
//     })
//     console.log(`Deletion reason logged for user ${email}`)

//     const landings = await prisma.landing.findMany({
//       where: { userId: userToDelete.userId },
//       select: { id: true }
//     })
//     const landingIds = landings.map(l => l.id)
//     console.log(`Found ${landingIds.length} Landings for the user.`)

//     const landingPages = await prisma.landingPage.findMany({
//       where: { landingId: { in: landingIds } },
//       select: { landingPageId: true }
//     })
//     const landingPageIds = landingPages.map(lp => lp.landingPageId)
//     console.log(
//       `Found ${landingPageIds.length} LandingPages for those Landings.`
//     )

//     const pages = await prisma.page.findMany({
//       where: { landingPageId: { in: landingPageIds } },
//       select: { pageId: true }
//     })
//     const pageIds = pages.map(p => p.pageId)
//     console.log(`Found ${pageIds.length} Pages for those LandingPages.`)

//     // Perform all deletions in a transaction.
//     await prisma.$transaction(async tx => {
//       console.log('Deleting AgencyUser records...')
//       await tx.agencyUser.deleteMany({
//         where: { userId: userToDelete.userId }
//       })
//       console.log('AgencyUser records deleted.')

//       console.log('Deleting PaymentTransaction records...')
//       await tx.paymentTransaction.deleteMany({
//         where: { userId: userToDelete.userId }
//       })
//       console.log('PaymentTransaction records deleted.')

//       console.log('Deleting SystemLog records...')
//       await tx.systemLog.deleteMany({
//         where: { userId: userToDelete.userId }
//       })
//       console.log('SystemLog records deleted.')

//       console.log('Deleting Ticket records where user is assigned...')
//       await tx.ticket.deleteMany({
//         where: { assignedUserId: userToDelete.userId }
//       })
//       console.log('Ticket records deleted.')

//       if (pageIds.length > 0) {
//         console.log("Deleting Section records for user's Pages...")
//         await tx.section.deleteMany({
//           where: { pageId: { in: pageIds } }
//         })
//         console.log('Section records deleted.')
//       } else {
//         console.log('No related Pages found, skipping Section deletion.')
//       }

//       console.log('Deleting the user record...')
//       await tx.user.deleteMany({
//         where: { email }
//       })
//       console.log('User record deleted.')
//     })

//     console.log(`User deletion process for ${email} completed successfully.`)
//     return {
//       success: true,
//       message: 'User and related records deleted successfully'
//     }
//   } catch (error) {
//     console.error('Error deleting user:', error)
//     return {
//       success: false,
//       message: error instanceof Error ? error.message : 'Failed to delete user'
//     }
//   }
// }

// after enabling the agencyUser table
export async function deleteUser(email: string, deletionReason: string) {
  try {
    const supabaseAdmin = createAdminClient()
    const supabase = createClient()
    let userToDelete
    let supabaseUserId: string | null = null

    if (email) {
      userToDelete = await prisma.user.findUnique({
        where: { email }
      })
      if (!userToDelete) {
        return { success: false, message: 'User not found' }
      }
    } else {
      const {
        data: { user: authUser }
      } = await supabase.auth.getUser()
      if (!authUser) {
        return { success: false, message: 'Not authenticated' }
      }
      userToDelete = await prisma.user.findUnique({
        where: { userId: authUser.id }
      })
      if (!userToDelete) {
        return { success: false, message: 'User not found' }
      }
    }
    await prisma.accountDeletionLog.create({
      data: {
        userEmail: email,
        reason: deletionReason
      }
    })
    const landings = await prisma.landing.findMany({
      where: { agencyUserId: userToDelete.userId },
      select: { id: true }
    })
    const landingIds = landings.map(l => l.id)

    const landingPages = await prisma.landingPage.findMany({
      where: { landingId: { in: landingIds } },
      select: { landingPageId: true }
    })
    const landingPageIds = landingPages.map(lp => lp.landingPageId)

    const pages = await prisma.page.findMany({
      where: { landingPageId: { in: landingPageIds } },
      select: { pageId: true }
    })
    const pageIds = pages.map(p => p.pageId)

    // Perform all deletions in a transaction.
    await prisma.$transaction(async tx => {
      await tx.agencyUser.deleteMany({
        where: { userId: userToDelete.userId }
      })

      await tx.paymentTransaction.deleteMany({
        where: { agencyUserId: userToDelete.userId }
      })
      await tx.systemLog.deleteMany({
        where: { agencyUserId: userToDelete.userId }
      })
      await tx.ticket.deleteMany({
        where: { assignedAgencyUserId: userToDelete.userId }
      })

      if (pageIds.length > 0) {
        await tx.section.deleteMany({
          where: { pageId: { in: pageIds } }
        })
      } else {
        // console.log('No related Pages found, skipping Section deletion.')
      }

      await tx.user.deleteMany({
        where: { email }
      })
      // console.log('User record deleted.')
    })

    const {
      data: { user }
    } = await supabase.auth.getUser()

    if (user) {
      supabaseUserId = user.id
    }

    if (supabaseUserId) {
      const { error: deleteError } =
        await supabaseAdmin.auth.admin.deleteUser(supabaseUserId)
      if (deleteError) {
        return {
          success: false,
          message: `Deleted from DB but failed from Supabase Auth: ${deleteError.message}`
        }
      }
    }

    return {
      success: true,
      message: 'User and related records deleted successfully'
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Failed to delete user'
    }
  }
}
