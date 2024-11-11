import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Check if the 'SUBACCOUNT_USER' role exists, and create it if not
  const existingRole = await prisma.role.findUnique({
    where: { roleName: 'SUBACCOUNT_USER' }
  })

  let role
  if (!existingRole) {
    role = await prisma.role.create({
      data: {
        roleName: 'SUBACCOUNT_USER',
        description: 'A standard user for subaccounts'
      }
    })
    console.log('Role SUBACCOUNT_USER created')
  } else {
    role = existingRole
    console.log('Role SUBACCOUNT_USER already exists')
  }

  // Check if the user already exists to prevent duplicates
  const existingUser = await prisma.user.findUnique({
    where: { email: 'john.doe@example.com' }
  })

  if (!existingUser) {
    await prisma.user.create({
      data: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        industry: 'Technology',
        numOfEmployees: '1-10',
        companyName: 'Example Corp',
        createdAt: new Date(),
        updatedAt: new Date(),
        roleName: role.roleName // Assign the created or existing role to the user
      }
    })
    console.log('User John Doe created')
  } else {
    console.log('User John Doe already exists')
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

// import { PrismaClient } from '@prisma/client'

// const prisma = new PrismaClient()

// async function main() {
//   const roleCount = await prisma.role.count()
//   if (roleCount === 0) {
//     await prisma.role.create({
//       data: {
//         roleName: 'SUBACCOUNT_USER',
//         description: 'A standard user for subaccounts'
//       }
//     })
//     console.log('Done')
//   } else {
//     console.log("Table isn't empty")
//   }
// }

// main()
//   .catch(e => {
//     console.error(e)
//     process.exit(1)
//   })
//   .finally(async () => {
//     await prisma.$disconnect()
//   })
