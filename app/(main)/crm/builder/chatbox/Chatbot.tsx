'use client'

import React, { useState, useEffect, useRef } from 'react'
import { ChatHeader } from './components/ChatHeader'
import { ChatMessage } from './components/ChatMessage'
import { ChatInput } from './components/ChatInput'
import { TypingIndicator } from './components/TypingIndicator'
import { useChatbot } from './hooks/useChatbox'
import type { ChatbotProps } from './types'
import ChatLoadingAnimation from '@/app/builder/_components/ChatLoadingAnimation'
import { useCredits } from "@/context/credits-context/Credits-context"
import NotificationBar from '@/components/shared/NotificationBar'
import Image from 'next/image'

const Chatbot: React.FC<ChatbotProps> = ({
  generatedResponse = {},
  setContent = () => { },
  isEditRequest,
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
    // handleVariantSelect,
    selectedVariantId,
    isGeneratingContent,
    isEditing
  } = useChatbot(chatbotData, setContent, setIsOpen, flowHandler, isEditRequest)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSetIsOpen = (value: boolean) => {
    setIsOpen(value);
    setIsOpenProp?.(value);
  };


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

  const { creditStatus } = useCredits()

  return (
    <div
      className={`
        fixed z-50 
        ${isOpen
          ? 'inset-0 h-[100dvh] md:inset-auto md:right-0 md:bottom-0'
          : 'bottom-4 right-4'
        }
      `}
    >
      {isOpen ? (
        <div className="flex rounded-none h-[100dvh] w-full flex-col bg-white md:h-[calc(100vh-40px)] md:mt-[40px] md:w-[480px]  md:shadow-lg">
          <ChatHeader
            onClose={() => handleSetIsOpen(false)}
            className="flex-none border-b"
            title={config.title || "Walter AI"}
            showNewMessage={config.showNewMessage ?? true}
            showHistory={config.showHistory ?? true}
          />

          <div className="flex-1 overflow-y-auto bg-gray-50">
            {isMobile && isGeneratingContent ? (
              <ChatLoadingAnimation isLoading={true} />
            ) : (
              <div className="p-4 space-y-4">
                {messages.map((message, index) => (
                  <ChatMessage
                    key={index}
                    message={message}
                    heroVariants={message.showVariants ? heroVariants : null}
                    // onVariantSelect={handleVariantSelect}
                    selectedVariantId={selectedVariantId}
                  />
                ))}
                {isTyping && <TypingIndicator />}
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
            className="flex-none border-t bg-white"
            disabled={isGeneratingContent}
            placeholder={isEditing ? "Describe your edits..." : "Type a message..."}
          />
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2E6CFF] shadow-lg transition-colors hover:bg-blue-custom"
        >
          <Image
            src="/images/AI.svg"
            alt="Chatbot"
            className="h-6 w-6"
            width={6}
            height={6}
          />
        </button>
      )}
    </div>
  )
}

export default Chatbot
