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
  const messagesEndRef = useRef<HTMLDivElement>(null)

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

  // Inject styles directly without useEffect
  injectChatbotStyles();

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
      className={`
        fixed z-50 max-h-[100vh] max-h-[100svh]
        ${isOpen 
           // ? : 'w-full md:w-1/3 right-0 top-[40px] h-[calc(100vh-40px)]'
          ? 'chatbot-responsive-width right-0 top-[40px]' 
          : 'bottom-4 right-4'
        }
      `}
    >
      {isOpen ? (
        <div className="flex h-full w-full flex-col bg-white shadow-lg">
          <ChatHeader 
            onClose={() => handleSetIsOpen(false)}
            className="flex-none border-b"
            title={config.title || "Default Title"}
            showNewMessage={config.showNewMessage ?? true}
            showHistory={config.showHistory ?? true}
          />
          
          <div className="flex-1 overflow-y-auto bg-gray-50 max-h-[calc(100vh-95px)] max-h-[calc(100svh-95px)]">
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
            className="h-6 w-auto object-contain"
          />
        </button>
      )}
    </div>
  )
}

export default Chatbot
