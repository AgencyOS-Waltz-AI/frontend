import { JsonValue } from '@prisma/client/runtime/library'
import { Editor } from 'grapesjs'

export interface EditorProps {
  editor?: Editor | null
  content: string
  landingDomain?: string
  siteName?: string
  siteId?: number
  landingPageId?: string
  subaccountId?: string
  landingId?: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  landingPageDetails?: any
  isSaveButtonDsiabled?: boolean
  html?: string
  openSignupModal?: () => void
  onSave?: () => void
  currentGeneratedPage?: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setPage?: (data: any) => void
  onEditorInitialized?: (editor: Editor) => void
  getCustomFields?: () => Promise<CustomFieldOption[]>
  isShowingCopilotSidebar?: boolean
  templateFromScratch: boolean
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  templatesDetail?: any
  compaignEdit?: boolean
  setIsEditRequest?: React.Dispatch<React.SetStateAction<boolean>>
  setContent?: React.Dispatch<React.SetStateAction<string>>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  templateVariables?: any
}

export interface CustomFieldOption {
  value: string
  label: string
}

export interface PageData {
  landingPageId: string
  createdAt: Date
  updatedAt: Date | null
  siteHsrId: number
  pageId: string
  pageName: string
  pageDescription: string
  contentJson: JsonValue
  status: boolean
  funnelId: number | null
  pagePath: string | null
  aiContentJson?: JsonValue
  aiEnhanced?: boolean | null
  conversionGoal?: number
  tagName?: string | null // Update to allow null
}
