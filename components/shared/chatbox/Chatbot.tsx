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

const Chatbot: React.FC<ChatbotProps> = ({ 
  generatedResponse = {}, 
  setContent = () => {},
  setBlocksAnimationLoading,
  config = {
    title: "Walter AI",
    initialOpen: true,
    showNewMessage: true,
    showHistory: true,
  },
  flowHandler,
  initialData = {},
  selectedFolderName,
  setIsOpenState: setIsOpenProp
  

}) => {
  const [isOpen, setIsOpen] = useState(config.initialOpen)
  const [isMobile, setIsMobile] = useState(false)
  const [keyboardVisible, setKeyboardVisible] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const chatContainerRef = useRef<HTMLDivElement>(null)

  const chatbotData = {
    ...generatedResponse,
    ...initialData,
    selectedFolderName,
  };

  
  const { 
    isTyping, 
    messages, 
    handleUserInput, 
    heroVariants,
    handleVariantSelect,
    selectedVariantId,
    isGeneratingContent,
  } = useChatbot(chatbotData, setContent, setIsOpen, flowHandler, setBlocksAnimationLoading)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSetIsOpen = (value: boolean) => {
    setIsOpen(value);
    setIsOpenProp?.(value); 
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.visualViewport) {
        const isKeyboardVisible = window.visualViewport.height < window.innerHeight * 0.7
        setKeyboardVisible(isKeyboardVisible)
        
        if (chatContainerRef.current && isKeyboardVisible) {
          chatContainerRef.current.style.height = `${window.visualViewport.height}px`
        }
      }
    }

    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', handleResize)
      return () => window.visualViewport?.removeEventListener('resize', handleResize)
    }
  }, [window?.visualViewport?.height])
  
  // Inject styles
  injectChatbotStyles()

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

  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    checkIfMobile()
    window.addEventListener('resize', checkIfMobile)
    
    return () => window.removeEventListener('resize', checkIfMobile)
  }, [])

  return (
    <div 
      // ref={chatContainerRef}
      className={`
        fixed z-50
        ${isOpen 
          ? 'chatbot-responsive-width right-0 top-0 lg:top-[40px]' 
          : 'bottom-4 right-4'
        }
      `}
    >
      {isOpen ? (
        <div className={`flex w-full flex-col h-[100dvh] bg-white sm:h-[calc(100vh-40px)] md:rounded-lg md:shadow-lg ${keyboardVisible ? 'overflow-hidden' : ''}`}>
          <ChatHeader 
            onClose={() => handleSetIsOpen(false)}
            className="flex-none border-b"
            title={config.title || "Default Title"}
            showNewMessage={config.showNewMessage ?? true}
            showHistory={config.showHistory ?? true}
          />
          
          <div className={`flex-1 overflow-y-auto bg-white max-h-[calc(100vh-95px)] max-h-[calc(100svh-95px)]`}>
            {isMobile && isGeneratingContent ? (
              <ChatLoadingAnimation isLoading={true} />
            ) : (
              <div className="p-4 space-y-4">
                {messages.map((message, index) => (
                  <ChatMessage 
                    key={index} 
                    message={message}
                    heroVariants={message.showVariants ? heroVariants : null}
                    onVariantSelect={handleVariantSelect}
                    selectedVariantId={selectedVariantId}
                  />
                ))}
                {isTyping && <TypingIndicator />}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          <ChatInput 
            onSend={handleUserInput} 
            className="flex-none border-t bg-white"
          />
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2E6CFF] shadow-lg transition-colors hover:bg-blue-600"
        >
          <img 
            src="/images/AI.svg" 
            alt="Chatbot"
            className="min-h-6 min-w-6"
          />
        </button>
      )}
    </div>
  )
}

export default Chatbot
