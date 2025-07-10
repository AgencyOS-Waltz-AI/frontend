'use client'

import React, { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { ChatHeader } from './components/NewChatHeader'
import { ChatMessage } from './components/NewChatMessage'
import { ChatInput } from './components/NewChatInput'
import { TypingIndicator } from './components/NewTypingIndicator'
import { useChatbot } from './hooks/useChatbox'
import { useChatbot as useChatbotContext } from '@/context/chatbot-context/chatbotContext'
import { injectChatbotStyles } from './utils/styles'
import type { ChatbotProps } from './types'
import ChatLoadingAnimation from '@/app/builder/_components/ChatLoadingAnimation'
import StreamingProgressBar from '@/app/builder/_components/StreamingProgressBar'
import SectionPromptLoader from './components/SectionPromptLoader'
import { clearHistory } from './utils/api'
import { ThreadHistoryPopup } from './components/ThreadHistoryPopup'
import './styles.css'
import { useCredits } from '@/context/credits-context/Credits-context'
import NotificationBar from '@/components/shared/NotificationBar'
import { useIsMobile } from '@/hooks/use-mobile'
import { set } from 'date-fns/fp'
import { WALTER_CHAT_MESSAGE_KEY } from './constants'

const Chatbot: React.FC<ChatbotProps> = ({
  generatedResponse = {},
  setContent = () => {},
  setBlocksAnimationLoading,
  config = {
    title: 'Walter',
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
  setIsGeneratingSectionPrompts,
  isOpen,
  setIsOpen
}) => {
  // const [isOpen, setIsOpen] = useState(config.initialOpen)
  const isMobile = useIsMobile()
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
  // const [isExpanded, setIsExpanded] = useState(false)
  // const [position, setPosition] = useState({ x: 0, y: 0 })
  const { position, setPosition, isExpanded, setIsExpanded } =
    useChatbotContext()

  const [isDragging, setIsDragging] = useState(false)
  const dragStartRef = useRef({ x: 0, y: 0, posX: 0, posY: 0 })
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
    handleRepoIgnore,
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
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'end'
      })
    }
  }

  const handleExpand = () => {
    setIsExpanded(!isExpanded)
  }

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) return

    if (
      e.target instanceof Element &&
      (e.target.tagName === 'BUTTON' ||
        e.target.closest('button') ||
        e.target.closest('.message-bubble') ||
        e.target.tagName === 'INPUT' ||
        e.target.tagName === 'TEXTAREA')
    ) {
      return
    }

    e.preventDefault() // Prevent text selection
    setIsDragging(true)
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      posX: position.x,
      posY: position.y
    }
  }

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return

    e.preventDefault() // Prevent text selection during drag

    // Direct update without requestAnimationFrame for immediate response
    const dx = e.clientX - dragStartRef.current.x
    const dy = e.clientY - dragStartRef.current.y

    setPosition({
      x: dragStartRef.current.posX + dx,
      y: dragStartRef.current.posY + dy
    })
  }

  const handleMouseUp = (e: MouseEvent) => {
    if (isDragging) {
      e.preventDefault()
      setIsDragging(false)
    }
  }

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove, {
        passive: false,
        capture: true
      })
      window.addEventListener('mouseup', handleMouseUp, {
        passive: false,
        capture: true
      })
    } else {
      window.removeEventListener('mousemove', handleMouseMove, {
        capture: true
      })
      window.removeEventListener('mouseup', handleMouseUp, { capture: true })
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove, {
        capture: true
      })
      window.removeEventListener('mouseup', handleMouseUp, { capture: true })
    }
  }, [isDragging])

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
      // setIsMobile(width < 768)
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
    // Respect the initialOpen config only if no external isOpen is provided initially
    if (isOpen === undefined && config.initialOpen) {
      setIsOpen!(true)
    }
  }, [config.initialOpen, setIsOpen])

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

  useEffect(() => {
    if (isMobile) {
      setPosition({ x: 0, y: 0 })
    }
  }, [isMobile])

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

  const chatboxContainerClass = `
  flex flex-col
  ${
    isMobile
      ? `w-[95vw] ${isExpanded ? 'h-[98dvh]' : 'h-[98vh]'}`
      : isExpanded
        ? 'h-[640px] w-[786px]'
        : 'h-[350px] w-[420px]'
  }
  bg-black bg-opacity-20 backdrop-blur-[2.5px] rounded-t-[28px] rounded-b-[38px] shadow-lg overflow-hidden transition-all duration-300 ease-in-out
  ${isIPadMini ? 'ipad-mini-container' : ''}
`.trim()

  const positionStyle = {
    transform:
      position.x === 0 && position.y === 0
        ? isMobile
          ? `translate3d(0, 0, 0)`
          : `translate3d(-50%, 0, 0)`
        : `translate3d(${position.x}px, ${position.y}px, 0)`,
    // willChange: 'transform',
    transformOrigin: 'center center',
    transition: isDragging ? 'none' : 'transform 0.1s',
    left: isMobile ? '2.5vw' : '50%',
    top: '1%',
    // position: 'fixed',
    zIndex: 50
  }

  const handleCloseWalter = () => {
    try {
      localStorage.setItem(WALTER_CHAT_MESSAGE_KEY, '')
      resetChat()
      setIsOpen!(false)
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div
      ref={chatContainerRef}
      className={`fixed z-50 transition-all duration-300 ${isIPadMini ? 'ipad-mini-chatbot' : ''}`}
      style={isOpen ? positionStyle : {}}
    >
      {isOpen && (
        <div
          className={`custom-scrollbar ${chatboxContainerClass} ${isDragging ? 'select-none' : ''}`}
          onMouseDown={handleMouseDown}
          style={{
            cursor: isDragging ? 'grabbing' : 'default',
            boxShadow: `
          -1px -1.2px 0.75px -0.5px rgba(255, 255, 255, 1),
        2px 2px 0.75px -1.25px rgba(255, 255, 255, 1),
        0.1px 0.1px 3px 0px rgba(0, 0, 0, 0.2),
        -0.1px -0.1px 3px 0px rgba(0, 0, 0, 0.2),
        2px 2px 10px 0px rgba(0, 0, 0, 0.05) inset,
        -2px -2px 10px 0px rgba(0, 0, 0, 0.05) inset
      `
          }}
        >
          <ChatHeader
            onClose={handleCloseWalter}
            onExpand={handleExpand}
            isExpanded={isExpanded}
            className='flex-none'
            title={'Walter'}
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
                // console.log('Closing thread history popup')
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

          <div className={`walter-scrollbar flex-1 overflow-y-auto`}>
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
              <div className='flex flex-col space-y-4 overflow-y-auto p-4 px-5 pb-6 md:p-4'>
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
                    onRepoIgnore={handleRepoIgnore}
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

          {creditStatus &&
            creditStatus.isLowCredit &&
            creditStatus.currentBalance > 0 && (
              <div className='relative z-10 border-t'>
                <NotificationBar
                  mainMessage={`Your credit balance is low (${creditStatus.currentBalance} credits remaining)`}
                  message='Walter may not be able to complete future actions'
                  variant='warning'
                  buttonText='Top Up Now'
                  buttonLink='/settings/workspace?view=credits'
                  secondaryButtonText='Enable Auto Recharge'
                  secondaryButtonLink='/settings/workspace?tab=plans_and_billings'
                />
              </div>
            )}

          <ChatInput
            onSend={handleUserInput}
            className='flex-none'
            disabled={isGeneratingContent || isGeneratingPage}
            isExpanded={isExpanded}
            placeholder={
              isGeneratingContent
                ? 'Generating home page...'
                : isGeneratingPage
                  ? `Generating ${currentPage} page...`
                  : 'Write your prompt to generate'
            }
          />
        </div>
      )}
    </div>
  )
}

export default Chatbot
