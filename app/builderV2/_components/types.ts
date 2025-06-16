import { JsonValue } from "@prisma/client/runtime/library";
import type { Editor } from 'grapesjs';

export interface EditorProps {
    content: string;
    landingDomain?: string;
    siteName?: string;
    siteId?: number;
    landingPageId?: string;
    subaccountId?: string;
    landingId?: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    landingPageDetails?: any;
    html?: string;
    openSignupModal?: () => void;
    currentGeneratedPage?: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setPage?: (data: any) => void;
    onEditorInitialized?: (editor: Editor) => void; // Add this line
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