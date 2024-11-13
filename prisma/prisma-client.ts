// import { PrismaClient } from '@prisma/client'

// const prisma = new PrismaClient()
// export default prisma

// Approach uses the singleton pattern in development to avoid multiple instances of PrismaClient
import { PrismaClient } from '@prisma/client'

// Check if we already have a Prisma client instance in the global object
declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined
}

const prisma = globalThis.prisma || new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalThis.prisma = prisma

export default prisma
