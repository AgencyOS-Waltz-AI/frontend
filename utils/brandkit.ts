import { BrandKit } from '@/hooks/brands-repo/use-brandkits'

export const checkIfBrandRepoNameAlreadyExist = (
  name: string,
  brandkitList: BrandKit[]
) => {
  return brandkitList.some(
    brandkit => brandkit.name.toLowerCase() === name.toLowerCase()
  )
}
