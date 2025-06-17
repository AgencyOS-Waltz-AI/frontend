/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Editor } from 'grapesjs'

import { BrandRepositoryResponse } from '@/lib/brand-repo-services'
import { SetStateAction } from 'react'
import { Dispatch } from 'react'

export interface Repo {
  id: string
  name: string
  colors?: []
}

export interface Message {
  text: string
  sender: 'user' | 'bot'
  choices?: Array<{
    id: number
    text: string
    description?: string
    tooltip?: string
  }>
  images?: Array<{
    url: string
    actionButton?: {
      text: string
      onClick: () => void
    }
  }>
  showVariants?: boolean
  variants?: Array<{
    id: number
    description: string
    html: string
  }>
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
  setContent?: (content: string, pageName?: string) => void
  setBlocksAnimationLoading?: (loading: boolean) => void
  containerHeight?: number
  config?: ChatbotConfig
  pageDetails?: any
  // Add flow handler to props
  flowHandler?: ChatFlowHandler
  initialData?: Record<string, any>
  selectedFolderName?: string
  setIsOpenState?: (isOpen: boolean) => void
  setIsOpen?: (isOpen: boolean) => void
  isOpen?: boolean
  setStreamingProgress?: (progress: number) => void
  setIsStreaming?: (isStreaming: boolean) => void
  setIsGeneratingSectionPrompts?: (isGenerating: boolean) => void
  getEditorInstance?: () => Editor | null;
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
    sendMessage: (text: string, options?: any) => Promise<void>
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
    sendMessage: (text: string, options?: any) => Promise<void>,
    initalData: any,
    activeThreadId: string,
    setIsTyping: Dispatch<SetStateAction<boolean>>
  ) => Promise<{
    newState: ChatFlowState
    variants?: Array<{
      id: number
      description: string
      html: string
    }> | null
    content?: string
    sectionScripts?: string
    navigateTo?: string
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

  handleRepoSelection?: (
    repo: Repo | undefined,
    state: ChatFlowState,
    sendMessage: (text: string, options?: any) => Promise<void>
  ) => Promise<{ content?: string; closeChat?: boolean; newState?: any }>

  // Handle variant selection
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

  generateAdditionalPage?: (
    pageName: string,
    state: ChatFlowState,
    sendMessage: (text: string, options?: any) => Promise<void>,
    setStreamingProgress?: (progress: number) => void,
    setIsStreaming?: (isStreaming: boolean) => void
  ) => Promise<{
    content?: string
    newState?: ChatFlowState
    closeChat?: boolean
  }>
}
