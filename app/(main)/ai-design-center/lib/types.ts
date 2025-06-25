import { RoleName } from '@prisma/client'
import { LucideIcon } from 'lucide-react'

export interface ISidebarLink {
  title: string
  path: string
  id: string
  icon?: LucideIcon | string
  isHeader?: boolean
  className?: string
  subLinks?: ISidebarLink[]
  iconFilledUrl?: string
  iconOutlinedUrl?: string
}

export interface Tool {
  title: string
  image: string
  path: string
}

export interface User {
  id: string
  Agency?: {
    id: string
    AgencyUser: {
      id: string
      userId?: string
      agencyId: string
      roleName?: RoleName
    }[]
  }
}

export interface PromptInputOptions {
  quality: 'Super' | 'Ultra'
  aspectRatio: '16:9' | '1:1' | '9:16' | '4:3' | '3:2' | '3:4' | '2:3'
  imagesCount: '1' | '2' | '3' | '4'
}

export interface ImageGallery {
  assetId: string
  createdAt: string
  updatedAt: string
  mediaType: string
  s3filePath: string
  altText: string | null
  imageName: string | null
  preGenerated: boolean
  imageCategory: string
  prompt: string | null
  aspectRatio: string | null
  imageQuality: string | null
  format: string | null
  url: string
}
