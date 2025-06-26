// All the shared GrapesJS types live here ✔

import { landingPageWithPages } from '../../actions/types'

export type GrapesProjectData = {
  pages?: Array<{
    id: string
    type: string
    frames: Array<{
      component: {
        type: string
        components: unknown[]
        stylable?: string[]
      }
    }>
  }>
  assets?: unknown[]
  styles?: unknown[]
  css?: string
  html?: string
  [key: string]: unknown
  openSignupModal?: () => void
}

export interface PageComponent {
  type: string
  components?: unknown[]
  [key: string]: unknown
}

export interface PageFrame {
  component: {
    type: string
    components: PageComponent[]
    [key: string]: unknown
  }
}

export interface Page /* DB model coming from your API */ {
  id: string
  type: string
  frames: PageFrame[]
}

export interface PageData {
  pageId: string
  pageName: string
  status: boolean
  tagName?: string | null
  contentJson?: unknown
  publishedStatus?: boolean
}

export interface GrapesEditorProps {
  landingDomain?: string
  landingPageId?: string
  subaccountId?: string
  landingPageDetails?: landingPageWithPages
  siteId?: number
  siteName?: string
  landingId?: string
  isShowingCopilotSidebar?: boolean
  templateFromScratch: boolean
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  templatesDetail?: any
  compaignEdit?: boolean
  html: string
  setIsEditRequest: React.Dispatch<React.SetStateAction<boolean>>
  setContent: React.Dispatch<React.SetStateAction<string>>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  templateVariables: any
}
