import { Prisma } from '@prisma/client'
import React from 'react'
import { FC } from 'react'

export interface ISidebarLink {
  title: string
  path?: string
  subLinks?: ISidebarLink[]
  id: string
  icon?: FC<React.SVGProps<SVGSVGElement>>
  iconOutlinedUrl?: string
  iconFilledUrl?: string
}
export interface ISortOption {
  title: string
  value: string
}

export interface ILandingPreview {
  title: string
  updateDate: Date
  imageUrl: string
  subaccountId: string
  landingId: string
  landingPageId: string
}

export enum LoginProviders {
  GOOGLE = 'google',
  FACEBOOK = 'facebook',
  LINKEDIN = 'linkedin_oidc'
}

export const prettyLoginProviders: Record<LoginProviders, string> = {
  [LoginProviders.GOOGLE]: 'Google',
  [LoginProviders.FACEBOOK]: 'Facebook',
  [LoginProviders.LINKEDIN]: 'LinkedIn'
}

export type BuilderBtns =
  | 'button'
  | 'text'
  | 'heading'
  | 'container'
  | 'section'
  | 'contactForm'
  | 'paymentForm'
  | 'link'
  | '2Col'
  | '3Col'
  | '4Col'
  | '2Row'
  | '3Row'
  | '4Row'
  | 'list'
  | 'video'
  | 'audio'
  | '__body'
  | 'image'
  | 'script'
  | null

export const defaultStyles: React.CSSProperties = {
  backgroundPosition: 'center',
  objectFit: 'cover',
  backgroundRepeat: 'no-repeat',
  textAlign: 'left',
  opacity: '100%'
}

export const defaultHeadingFontSize = {
  h1: '36px',
  h2: '24px',
  h3: '21px',
  h4: '18px',
  h5: '16px',
  h6: '14px'
} as const // "as const" ensures this remains a fixed set of values

export const defaultButtonStyles: React.CSSProperties = {
  backgroundColor: '#1D4ED8',
  color: 'white',
  padding: '10px 20px',
  borderRadius: '5px',
  textAlign: 'center',
  cursor: 'pointer',
  border: 'none',
  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
  transition: 'background-color 0.3s ease, transform 0.3s ease',
  width: 'fit-content'
}

export const defaultImageStyles: React.CSSProperties = {
  width: '100',
  height: '100'
}

// Define a type that represents the valid keys of defaultHeadingFontSize
export type HeaderLevel = keyof typeof defaultHeadingFontSize

export type UpsertLandingPage = Prisma.LandingPageCreateWithoutLandingInput

// export type GetMediaFiles = Prisma.PromiseReturnType<typeof getMedia>

export type AssetSearchState = {
  search?: string
  range?: string
  type?: string
}

export type AssetHeader = {
  title?: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setaddedData?: React.Dispatch<React.SetStateAction<any[] | null>>
}

export type Card = {
  title: string
  description: string
  features: string[]
  isHighlighted: boolean
  buttonText?: string
  monthlyPrice?: string
  yearlyPrice?: string
  isEnterprise?: boolean
  priceNote?: string
}
