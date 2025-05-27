interface TextStylesType {
  fontFamily: string
  fontSize: string
  fontWeight: string
  letterSpacing: string
  lineHeight: string
}

interface SocialHandles {
  platform: string
  accountUrl: string
  logoUrl: string
}

interface StyleAssets {
  logo: string
  colors: {
    primary: string[]
    secondary: string[]
  }
  textStyles: {
    heading: TextStylesType
    subheading: TextStylesType
    body: TextStylesType
    buttons: TextStylesType
  }
  brandVoice: string
  tagline: string
  socialHandles: SocialHandles[]
}

export interface BrandKit {
  id: string
  name: string
  colors: string[]
  styleAssets: StyleAssets
  tagline: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  socialHandles: Record<string, any>
  brandVoice: string
}

export interface UseBrandKitsReturn {
  brandKits: BrandKit[]
  createBrandKit: (name: string) => void
  isEmpty: boolean
}
