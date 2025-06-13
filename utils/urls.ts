import { ENV } from '@/config/env'
import { getUserFromLocalStorage } from './storage'
import { getUserDataRegion } from '@/lib/auth-service'

export const getRegionBasedBaseUrl = (region: string) => {
  if (region.includes('us')) {
    return ENV.BASE_URL_US
  } else if (region.includes('eu')) {
    return ENV.BASE_URL_EU
  }
  return ENV.BASE_URL_DEFAULT
}

export const getRegionBasedBaseUrlFromUserRegion = async () => {
  const user = getUserFromLocalStorage()
  const email = user?.userInfo.user.email

  if (!email) {
    return ENV.AWS_DEFAULT_REGION
  }

  const region = await getUserDataRegion(email)
  if (region.includes('us')) {
    return ENV.BASE_URL_US
  } else if (region.includes('eu')) {
    return ENV.BASE_URL_EU
  }
  return ENV.BASE_URL_DEFAULT
}
