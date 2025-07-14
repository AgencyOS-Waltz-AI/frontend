'use client'

import React, { useEffect, useRef, useState } from 'react'
import { ChatHeader } from './components/ChatHeader'
import { ChatMessage } from './components/ChatMessage'
import { ChatInput, tools } from './components/ChatInput'
import { TypingIndicator } from './components/TypingIndicator'
import { useChatbot } from './hooks/useChatbox'
import type { ChatbotProps } from './types'
import { injectChatbotStyles } from './utils/styles'
import ChatLoadingAnimation from '@/app/builder/_components/ChatLoadingAnimation'
import StreamingProgressBar from '@/app/builder/_components/StreamingProgressBar'
import SectionPromptLoader from './components/SectionPromptLoader'
import ToolOverlay from '@/app/builderV2/_components/ToolOverlay'
import GrapesJSBlocksPanel from '@/app/builderV2/_components/panels/GrapesJSBlocksPanel'
import GrapesJSLayersPanel from '@/app/builderV2/_components/panels/GrapesJSLayersPanel'
import GrapesJSStylePanel from '@/app/builderV2/_components/panels/GrapesJSStylePanel'
import GrapesJSTraitPanel from '@/app/builderV2/_components/panels/GrapesJSTraitPanel'
import { BrandRepositoryResponse, fetchBrandRepositories } from '@/lib/brand-repo-services'

const Chatbot: React.FC<ChatbotProps> = ({
  generatedResponse = {},
  setContent = () => {},
  config = {
    title: 'Walter AI',
    initialOpen: true,
    showNewMessage: true,
    showHistory: true
  },
  flowHandler,
  initialData = {},
  setIsOpenState: setIsOpenProp,
  getEditorInstance
}) => {
  const [isOpen, setIsOpen] = useState(config.initialOpen)
  const [isMobile, setIsMobile] = useState(false)
  const [isIPadMini, setIsIPadMini] = useState(false)
  const [isTablet, setIsTablet] = useState(false)
  const [keyboardVisible, setKeyboardVisible] = useState(false)
  const [currentPage, setCurrentPage] = useState<string>('home')
  const [windowWidth, setWindowWidth] = useState(0)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const chatContainerRef = useRef<HTMLDivElement>(null)
  const [isEditModeEnabled, setIsEditModeEnabled] = useState(false)
  const isDefaultFlow = !flowHandler
  const [isLaptop, setIsLaptop] = useState(false)
  // Tool overlay state
  const [activeToolOverlay, setActiveToolOverlay] = useState<string | null>(
    null
  )
  const [isOverlayExpanded, setIsOverlayExpanded] = useState(false)


  const chatbotData = {
    ...generatedResponse,
    ...initialData
  }

 

  // Enhanced content handler for multi-page support
  const handleSetContent = (content: string) => {
    setContent(content)
  }


  const {
    isTyping,
    messages,
    handleUserInput,
    heroVariants,
    // handleVariantSelect,
    selectedVariantId,
    isGeneratingContent,
    isEditing,
    handleRepoSelect,
    handleRepoIgnore,
    selectedRepoId,
    handleChoiceSelect
  } = useChatbot(chatbotData, setContent, flowHandler)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSetIsOpen = (value: boolean) => {
    setIsOpen(value)
    setIsOpenProp?.(value)
  }

  const handleToolClick = (toolTitle: string) => {
    // If clicking the same tool that's already active, close it
    if (activeToolOverlay === toolTitle) {
      setActiveToolOverlay(null)
      return
    }

    // Open new overlay with the same expanded state as the previous one
    setActiveToolOverlay(toolTitle)
    // No need to change isOverlayExpanded state as it will persist
  }

  const handleCloseOverlay = () => {
    setActiveToolOverlay(null)
  }

  const handleToggleExpand = () => {
    setIsOverlayExpanded(!isOverlayExpanded)
  }

  // Render appropriate content based on the active tool
  const renderToolOverlayContent = () => {
    const editor = getEditorInstance ? getEditorInstance() : null
    switch (activeToolOverlay) {
      case 'Open Blocks':
        return <GrapesJSBlocksPanel editor={editor} />
      case 'Open Layer Manager':
        return <GrapesJSLayersPanel editor={editor} />
      case 'Settings':
        return <GrapesJSTraitPanel editor={editor} />
      case 'Open Style Manager':
        return <GrapesJSStylePanel editor={editor} />
      case 'AI Content':
        return (
          <div className='flex h-full items-center justify-center text-gray-400'>
            AI Content generation panel will be implemented soon
          </div>
        )
      default:
        return (
          <div className='flex h-full items-center justify-center text-gray-400'>
            {activeToolOverlay} panel content will be implemented soon
          </div>
        )
    }
  }

  // Update the device detection logic
  useEffect(() => {
    const checkDeviceType = () => {
      const width = window.innerWidth
      setWindowWidth(width)
      setIsMobile(width < 768)
      setIsLaptop(width >= 1024)
    }

    checkDeviceType()
    window.addEventListener('resize', checkDeviceType)
    return () => window.removeEventListener('resize', checkDeviceType)
  }, [])

  useEffect(() => {
    const handleResize = () => {
      if (window.visualViewport) {
        const isKeyboardVisible =
          window.visualViewport.height < window.innerHeight * 0.7
        setKeyboardVisible(isKeyboardVisible)

        if (chatContainerRef.current && isKeyboardVisible) {
          chatContainerRef.current.style.height = `${window.visualViewport.height}px`
        }
      }
    }

    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', handleResize)
      return () =>
        window.visualViewport?.removeEventListener('resize', handleResize)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Inject styles
  useEffect(() => {
    injectChatbotStyles()
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping])

  const chatboxContainerClass = `
    flex flex-col 
    ${isLaptop ? 'h-full' : windowWidth >= 768 && windowWidth <= 820 ? 'h-[104%]' : 'h-[106%]'}
    w-full ${isDefaultFlow ? 'bg-[#1E1E1E]' : 'bg-white'} md:rounded-lg md:shadow-lg overflow-hidden
  `.trim()

  return (
    <div
      ref={chatContainerRef}
      className={`chatbot-responsive-width fixed bottom-4 z-50 ${isDefaultFlow ? 'left-0' : 'right-0'} top-0 lg:top-[40px]`}
    >
      <div className={chatboxContainerClass}>
        {!isDefaultFlow && (
          <ChatHeader
            className={`flex-none border-b ${isDefaultFlow ? 'border-gray-700 bg-[#1E1E1E] text-white' : ''}`}
            title={config.title || 'Default Title'}
            showNewMessage={config.showNewMessage ?? true}
            showHistory={config.showHistory ?? true}
          />
        )}
        {isDefaultFlow && (
          <div className='mt-10 flex flex-none justify-end border-b border-gray-700 bg-[#1E1E1E] px-4 py-2 text-white lg:hidden'>
            <button
              onClick={() => handleSetIsOpen(false)}
              className='text-white transition-colors hover:text-gray-200'
            >
              <img src='/images/close.svg' alt='Close' width={20} height={20} />
            </button>
          </div>
        )}

        <div
          className={`flex-1 overflow-y-auto ${isDefaultFlow ? 'bg-[#1E1E1E] text-white' : 'bg-white'} relative max-h-[calc(100svh-95px)]`}
        >
          <div
            className={`p-4 ${isDefaultFlow ? 'space-y-0' : 'space-y-4'} ${activeToolOverlay && !isOverlayExpanded ? 'pb-[50%]' : ''}`}
          >
            {/* Blue Alert for Email Cost help user how much credits will */}
            {isDefaultFlow && (
              <div className="mb-4 flex items-center rounded-[8px] bg-[#001C3D] px-3 py-3 text-[#FFFFFF]">
                <div className="mr-3 flex h-6 w-6 items-center justify-center rounded-full bg-white">
                  <span className="text-sm font-medium text-blue-600">!</span>
                </div>
                <span className="text-[16px] font-normal ml-3">
                  Email creation will cost 50 credits
                </span>
              </div>
            )}
            
            {messages.map((message, index) => (
              // <ChatMessage
              //   key={index}
              //   message={message}
              //   selectedVariantId={selectedVariantId}
              //   isDefaultFlow={isDefaultFlow}
              //   repos={message.repos}
              // />

              <ChatMessage 
              key={index} 
              message={message}
              heroVariants={message.showVariants ? heroVariants : null}
              selectedVariantId={selectedVariantId}
              onChoiceSelect={handleChoiceSelect}
              isDefaultFlow={isDefaultFlow}
              repos={message.repos}
              onRepoSelect={handleRepoSelect}
              onRepoIgnore={handleRepoIgnore}
              selectedRepoId={selectedRepoId}
            />
            ))}
            {isTyping && <TypingIndicator />}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Tool overlay */}
        {isDefaultFlow && (
          <div
            className={`absolute left-0 right-0 ${
              isOverlayExpanded
                ? 'bottom-0 top-0 z-20'
                : 'bottom-[170px] z-10 h-1/2'
            } transition-all duration-300 ${
              activeToolOverlay
                ? 'translate-y-0 opacity-100'
                : 'pointer-events-none translate-y-full opacity-0'
            }`}
          >
            <ToolOverlay
              title={activeToolOverlay || ''}
              onClose={handleCloseOverlay}
              onExpand={handleToggleExpand}
              isExpanded={isOverlayExpanded}
            >
              {activeToolOverlay && renderToolOverlayContent()}
            </ToolOverlay>
          </div>
        )}

        <ChatInput
          onSend={handleUserInput}
          className={`chatbot-input-container flex-none border-t ${isDefaultFlow ? 'border-gray-700 bg-[#1E1E1E] text-white' : 'bg-white'} ${isIPadMini ? 'ipad-mini-input' : ''}`}
          disabled={isGeneratingContent}
          placeholder={
            isGeneratingContent
              ? 'Generating template...'
              : 'Type your message...'
          }
          isDefaultFlow={isDefaultFlow}
          onToolClick={handleToolClick}
          activeToolOverlay={activeToolOverlay}
        />
      </div>
    </div>
  )
}

export default Chatbot
