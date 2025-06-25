'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react'

interface ChatbotContextType {
  isChatbotOpen: boolean
  setIsChatbotOpen: (isOpen: boolean) => void
  position: { x: number; y: number }
  setPosition: (position: { x: number; y: number }) => void
  isExpanded: boolean
  setIsExpanded: (isExpanded: boolean) => void
  
}

const ChatbotContext = createContext<ChatbotContextType | undefined>(undefined)

export function ChatbotProvider({ children }: { children: ReactNode }) {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isExpanded, setIsExpanded] = useState(false)


  return (
    <ChatbotContext.Provider
      value={{
        isChatbotOpen,
        setIsChatbotOpen,
        position,
        setPosition,
        isExpanded,
        setIsExpanded
      }}
    >
      {children}
    </ChatbotContext.Provider>
  )
}

export function useChatbot() {
  const context = useContext(ChatbotContext)
  if (context === undefined) {
    throw new Error('useChatbot must be used within a ChatbotProvider')
  }
  return context
}
