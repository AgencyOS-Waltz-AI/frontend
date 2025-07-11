/* eslint-disable @typescript-eslint/no-explicit-any */

import { Repo } from '@/components/shared/chatbox/types'
import { Editor } from 'grapesjs'

export interface Message {
  text: string
  sender: 'user' | 'bot'
  images?: Array<{
    url: string
    actionButton?: {
      text: string
      onClick: () => void
    }
  }>
  showVariants?: boolean
  repos?: Repo[]
}

export interface Question {
  // id: number;
  q: string
  a: string
}

export interface ChatbotConfig {
  title?: string
  initialOpen?: boolean
  showNewMessage?: boolean
  showHistory?: boolean
}

export interface ChatbotProps {
  // userPrompt: string;
  // questions: Question[];

  generatedResponse?: any
  isEditRequest?: boolean
  setContent?: (content: string) => void
  setBlocksAnimationLoading?: (loading: boolean) => void
  containerHeight?: number
  config?: ChatbotConfig
  // Add flow handler to props
  flowHandler?: ChatFlowHandler
  initialData?: Record<string, any>
  selectedFolderName?: string
  setIsOpenState?: (isOpen: boolean) => void
  getEditorInstance?: () => Editor | null
}

// Generic state type for flow handlers

export type ChatFlowState = any

// Interface for chat flow handlers
export interface ChatFlowHandler {
  // Get initial messages based on the initial data

  getInitialMessages: (initialData: any) => Message[]

  // Get initial state based on the initial data

  getInitialState: (initialData: any) => ChatFlowState

  // Initialize the chat flow
  initialize: (
    state: ChatFlowState,
    sendMessage: (text: string, options?: any) => Promise<void>
  ) => Promise<{ variants?: any } | void>

  analyzePrompt?: (
    state: ChatFlowState,
    sendMessage: (text: string, options?: any) => Promise<void>,
    brandkit_id?: string
  ) => Promise<{
    question?: string
    choices?: Array<{
      id: number
      description: string
      html: string
    }>
    appreciation?: string
  }>

  // Handle user input
  handleUserInput: (
    input: string,
    state: ChatFlowState,
    sendMessage: (text: string, options?: any) => Promise<void>
  ) => Promise<{
    newState: ChatFlowState
    template?: string
  }>

  handleRepoSelection?: (
    repo: Repo | undefined,
    state: ChatFlowState,
    sendMessage: (text: string, options?: any) => Promise<void>
  ) => Promise<{ content?: string; closeChat?: boolean; newState?: any }>

  handleVariantSelection?: (
    variant: { id: number; description: string; html: string },
    state: any,
    sendMessage: (text: string, options?: any) => Promise<void>,
    setStreamingProgress?: (progress: number) => void,
    setIsStreaming?: (isStreaming: boolean) => void,
    setIsGeneratingSectionPrompts?: (isGenerating: boolean) => void
  ) => Promise<{
    content?: string
    closeChat?: boolean
    newState?: any
  }>

  generateVariants?: (
    state: ChatFlowState,
    sendMessage: (text: string, options?: any) => Promise<void>
  ) => Promise<{
    variants?: Array<{
      id: number
      description: string
      html: string
    }>
  } | null>

  generateTemplate?: (
    state: ChatFlowState,
    sendMessage: (text: string, options?: any) => Promise<void>
  ) => Promise<{ template?: string } | null>
}
