'use client'

import React, { useState, useEffect, useRef } from 'react'
import { ChatHeader } from './components/ChatHeader'
import { ChatMessage } from './components/ChatMessage'
import { ChatInput } from './components/ChatInput'
import { TypingIndicator } from './components/TypingIndicator'
import { useChatbot } from './hooks/useChatbox'
import { injectChatbotStyles } from './utils/styles'
import type { ChatbotProps } from './types'
import ChatLoadingAnimation from '@/app/builder/_components/ChatLoadingAnimation'
import StreamingProgressBar from '@/app/builder/_components/StreamingProgressBar'
import SectionPromptLoader from './components/SectionPromptLoader'
import { ThreadHistoryPopup } from './components/ThreadHistoryPopup'
import { clearHistory } from './utils/api'
import { useCredits } from "@/context/credits-context/Credits-context"
import NotificationBar from '@/components/shared/NotificationBar'

const Chatbot: React.FC<ChatbotProps> = ({
  generatedResponse = {},
  setContent = () => {},
  setBlocksAnimationLoading,
  config = {
    title: 'Walter AI',
    initialOpen: true,
    showNewMessage: true,
    showHistory: true
  },
  pageDetails,
  flowHandler,
  initialData = {},
  selectedFolderName,
  setIsOpenState: setIsOpenProp,
  setStreamingProgress,
  setIsStreaming,
  setIsGeneratingSectionPrompts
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
  const { creditStatus } = useCredits()
  const [loading, setLoading] = useState(false)

  const chatbotData = {
    ...generatedResponse,
    ...initialData,
    selectedFolderName,
    pageDetails
  }
  // Enhanced content handler for multi-page support
  const handleSetContent = (content: string, pageName: string = 'home') => {
    setContent(content, pageName)
    setCurrentPage(pageName)
  }

  const {
    isTyping,
    messages,
    handleUserInput,
    handleChoiceSelect,
    heroVariants,
    handleVariantSelect,
    selectedVariantId,
    isGeneratingContent,
    isGeneratingPage,
    isGeneratingSectionPrompts: isGeneratingSectionPromptsInternal,
    availablePages,
    currentState,
    resetChat,
    isLoadingMessages,
    // Add new thread-related items
    createNewThread,
    loadChatThread,
    toggleThreadHistory,
    chatThreads,
    activeThreadId,
    showThreadHistory,
    setShowThreadHistory,
    handleRepoSelect,
    selectedRepoId
  } = useChatbot(
    {
      ...chatbotData,
      isEditModeEnabled // Pass the edit mode state
    },
    handleSetContent,
    setIsOpen,
    flowHandler,
    setBlocksAnimationLoading,
    setStreamingProgress,
    setIsStreaming,
    setIsGeneratingSectionPrompts
  )

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSetIsOpen = (value: boolean) => {
    setIsOpen(value)
    setIsOpenProp?.(value)
  }

  // Detect iPad Mini
  const detectIPadMini = () => {
    if (typeof window === 'undefined') return false

    const viewportWidth = window.innerWidth
    const viewportHeight = window.innerHeight

    // iPad Mini 2021 viewport dimensions are around 744 x 1059
    const isIPadMiniPortrait =
      viewportWidth >= 740 &&
      viewportWidth <= 750 &&
      viewportHeight >= 1050 &&
      viewportHeight <= 1070

    const isIPadMiniLandscape =
      viewportWidth >= 1050 &&
      viewportWidth <= 1070 &&
      viewportHeight >= 740 &&
      viewportHeight <= 750

    return isIPadMiniPortrait || isIPadMiniLandscape
  }

  // Update the device detection logic
  useEffect(() => {
    const checkDeviceType = () => {
      const width = window.innerWidth
      setWindowWidth(width)
      setIsMobile(width < 768)
      setIsTablet(width >= 768 && width <= 1024)
      setIsLaptop(width >= 1024)
      setIsIPadMini(detectIPadMini())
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

    // Initial detection
    setIsIPadMini(detectIPadMini())
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Inject styles
  useEffect(() => {
    injectChatbotStyles()
  }, [])

  useEffect(() => {
    setIsOpen(config.initialOpen)
  }, [config.initialOpen])

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping])

  useEffect(() => {
    if (isOpen) {
      scrollToBottom()
    }
  }, [isOpen])

  // Add effect to reset chat when edit mode changes
  useEffect(() => {
    if (resetChat) {
      resetChat()
    }
  }, [isEditModeEnabled])

  // Generate suggestions for available pages
  const getPageSuggestions = () => {
    if (!availablePages || availablePages.length === 0) return null

    return (
      <div className='mb-2 mt-4'>
        <p className='mb-2 text-sm text-gray-500'>
          Available pages to generate:
        </p>
        <div className='flex flex-wrap gap-2'>
          {availablePages.map((page, index) => (
            <button
              key={index}
              className='rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800 transition-colors hover:bg-blue-200'
              onClick={() => {
                handleUserInput(`Generate ${page} page`)
                setCurrentPage(page)
              }}
            >
              {page.charAt(0).toUpperCase() + page.slice(1)}
            </button>
          ))}
        </div>
      </div>
    )
  }

  // if (isLoadingMessages) {
  //   return (
  //     <div className="flex items-center justify-center h-full">
  //       <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
  //     </div>
  //   );
  // }

  const chatboxContainerClass = `
    flex flex-col 
    ${isLaptop ? 'h-full' : windowWidth >= 768 && windowWidth <= 820 ? 'h-[104%]' : 'h-[106%]'}
    w-full bg-white md:rounded-lg md:shadow-lg overflow-hidden
    ${isIPadMini ? 'ipad-mini-container' : ''}
  `.trim()

  return (
    <div
      ref={chatContainerRef}
      className={`fixed z-50 ${
        isOpen
          ? 'chatbot-responsive-width right-0 top-0 lg:top-[40px]'
          : 'bottom-4 right-4'
      } ${isIPadMini ? 'ipad-mini-chatbot' : ''} `}
    >
      {isOpen ? (
        <div className={chatboxContainerClass}>
          <ChatHeader
            onClose={() => handleSetIsOpen(false)}
            className='flex-none border-b'
            title={
              currentPage !== 'home'
                ? `${config.title} - ${currentPage.charAt(0).toUpperCase() + currentPage.slice(1)} Page`
                : config.title || 'Default Title'
            }
            showNewMessage={config.showNewMessage ?? true}
            showHistory={config.showHistory ?? true}
            onNewChat={createNewThread}
            onShowHistory={toggleThreadHistory}
            loading={loading}
          />

          {/* Add Thread History Popup */}
          {showThreadHistory && (
            <ThreadHistoryPopup
              threads={chatThreads || []} // Ensure we never pass null
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              onSelectThread={(threadId: any) => {
                loadChatThread(threadId)
              }}
              onClose={() => {
                setShowThreadHistory(false)
              }}
            />
          )}

          {isDefaultFlow && (
            <div className='flex items-center gap-2 border-b bg-gray-50 px-4 py-3'>
              <label className='inline-flex cursor-pointer items-center'>
                <input
                  type='checkbox'
                  checked={isEditModeEnabled}
                  onChange={() => setIsEditModeEnabled(!isEditModeEnabled)}
                  className='peer sr-only'
                />
                <div className="peer relative h-6 w-11 rounded-full bg-gray-200 after:absolute after:start-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-[#2E6CFF] peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rtl:peer-checked:after:-translate-x-full"></div>
                <span className='ml-3 text-sm font-medium text-gray-700'>
                  {isEditModeEnabled ? 'Editing Enabled' : 'Enable Editing'}
                </span>
              </label>
            </div>
          )}

          <div
            className={`max-h-[calc(100svh-95px)] max-h-[calc(100vh-95px)] flex-1 overflow-y-auto bg-white`}
          >
            {isLoadingMessages ? (
              <div className='flex h-full items-center justify-center'>
                <div className='border-primary h-8 w-8 animate-spin rounded-full border-b-2' />
              </div>
            ) : (isMobile || currentPage !== 'home') &&
              (isGeneratingSectionPromptsInternal ||
                isGeneratingContent ||
                isGeneratingPage) ? (
              <div className='flex h-full items-center justify-center p-4'>
                {isGeneratingSectionPromptsInternal ? (
                  <SectionPromptLoader isLoading={true} />
                ) : (
                  <StreamingProgressBar
                    progress={currentState.streamingProgress || 0}
                    isStreaming={true}
                    inChatMode={true}
                  />
                )}
              </div>
            ) : (
              <div className='space-y-4 p-4'>
                {messages.map((message, index) => (
                  <ChatMessage
                    key={index}
                    message={message}
                    heroVariants={message.showVariants ? heroVariants : null}
                    onVariantSelect={handleVariantSelect}
                    selectedVariantId={selectedVariantId}
                    onChoiceSelect={handleChoiceSelect}
                    repos={message.repos}
                    onRepoSelect={handleRepoSelect}
                    selectedRepoId={selectedRepoId}
                  />
                ))}
                {isTyping && <TypingIndicator />}

                {/* Show available pages when hero is selected and home page is generated */}
                {!isTyping &&
                  !isGeneratingContent &&
                  availablePages &&
                  availablePages.length > 0 &&
                  !isEditModeEnabled &&
                  (!currentState.isEditMode ||
                    !currentState.currentEditRequest) &&
                  getPageSuggestions()}

                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {creditStatus && creditStatus.isLowCredit && creditStatus.currentBalance > 0 && (
            <div className="relative z-10 border-t">
              <NotificationBar
                mainMessage={`Your credit balance is low (${creditStatus.currentBalance} credits remaining)`}
                message="Walter may not be able to complete future actions"
                variant="warning"
                buttonText="Top Up Now"
                buttonLink="/settings/workspace?view=credits"
                secondaryButtonText="Enable Auto Recharge"
                secondaryButtonLink="/settings/workspace?tab=plans_and_billings"
              />
            </div>
          )}

          <ChatInput
            onSend={handleUserInput}
            className={`chatbot-input-container flex-none border-t bg-white ${isIPadMini ? 'ipad-mini-input' : ''}`}
            disabled={isGeneratingContent || isGeneratingPage}
            placeholder={
              isGeneratingContent
                ? 'Generating home page...'
                : isGeneratingPage
                  ? `Generating ${currentPage} page...`
                  : 'Type your message...'
            }
          />
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className='fixed bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#2E6CFF] shadow-lg transition-colors hover:bg-blue-custom'
        >
          <img src='/images/AI.svg' alt='Chatbot' className='min-h-6 min-w-6' />
        </button>
      )}
    </div>
  )
}

export default Chatbot
