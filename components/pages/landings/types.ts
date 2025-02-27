'use client'
import { Prisma } from '@prisma/client'

export type ExtendedLandingPage = Prisma.LandingPageGetPayload<{
  include: {
    Page: true
  }
}> & { email: string; subAccountId: string }
