// Comprehensive User interface for the application
// This includes commonly used fields across components
export interface User {
  userId: string
  email: string
  firstName?: string | null
  lastName?: string | null
  avatarUrl?: string | null
  agencyId?: string | null
  roleName?: string | null
  subscriptionStatus?: string | null
  phone?: string | null
  companyName?: string
  // Add other commonly used fields as needed
}

// For components that need the full Prisma User type
export type { User as PrismaUser } from '@prisma/client' 