import { PrismaClient, RoleName } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  try {
    // Create default roles if they don't exist
    const roles: { roleName: RoleName; description: string }[] = [
      {
        roleName: 'AGENCY_OWNER',
        description: 'Owner of the agency with full access'
      },
      {
        roleName: 'AGENCY_ADMIN',
        description: 'Admin user for agency management'
      },
      {
        roleName: 'SUBACCOUNT_USER',
        description: 'Standard user for subaccounts'
      },
      {
        roleName: 'SUBACCOUNT_GUEST',
        description: 'Guest user with limited access'
      }
    ]

    // console.log('Creating roles...')
    for (const role of roles) {
      await prisma.role.upsert({
        where: { roleName: role.roleName },
        update: {},
        create: {
          roleName: role.roleName,
          description: role.description
        }
      })
    }
    // console.log('Roles created successfully')

    // Create test user if it doesn't exist
    // console.log('Creating test user...')
    const testUser = await prisma.user.upsert({
      where: { email: 'john.doe@example.com' },
      update: {},
      create: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        industry: 'Technology',
        numOfEmployees: '1-10',
        companyName: 'Example Corp',
        roleName: 'SUBACCOUNT_USER'
      }
    })
    // console.log('Test user created successfully:', testUser.email)
  } catch (error) {
    console.error('Error during seeding:', error)
    throw error
  }
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
