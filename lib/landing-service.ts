import { motomoCreateSite } from './matomo-service'
import {
  createlandingPage as createlandingPagePrisma
} from './queries'

export const createlandingPage = async (
  name: string,
  landingId: string,
  subAccountId: string | undefined,
  email: string,
  userId?: string
) => {
  try {
    const { idSite } = await motomoCreateSite(name)
    
    const response = await createlandingPagePrisma(name, landingId, subAccountId, email, userId, idSite)

    return response
  } catch (error) {
    throw error
  }
}
