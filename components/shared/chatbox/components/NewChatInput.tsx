import Image from 'next/image'
import React, { useState, useEffect, useRef } from 'react'

interface ChatInputProps {
  onSend: (input: string) => Promise<void>
  className?: string
  isExpanded: boolean
  disabled?: boolean
  placeholder?: string
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSend,
  className,
  isExpanded,
  disabled,
  placeholder = 'Type a message...'
}) => {
  const [input, setInput] = useState('')
  const [textareaHeight, setTextareaHeight] = useState('h-10')
  const [borderRadius, setBorderRadius] = useState('32px')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSend = () => {
    if (input.trim()) {
      onSend(input)
      setInput('')
      setTextareaHeight('h-10')
      setBorderRadius('32px')
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto'
      }
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value)

    // Auto-resize textarea based on content
    const target = e.target
    target.style.height = 'auto'

    const newHeight = Math.min(target.scrollHeight, 120)
    target.style.height = `${newHeight}px`

    const maxRadius = 32
    const minRadius = 16

    if (newHeight > 40) {
      setTextareaHeight('h-auto')
      setBorderRadius(`${minRadius}px`)
    } else {
      setTextareaHeight('h-10')
      setBorderRadius(`${maxRadius}px`)
    }
  }

  // Reset textarea height when input is cleared
  useEffect(() => {
    if (input === '' && textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      setTextareaHeight('h-10')
      setBorderRadius('32px') //reset border radius
    }
  }, [input])

  return (
    <div
      className={`px-4 py-5 ${className || ''} min-h-[72px] ${!isExpanded && 'rounded-b-24'}`}
    >
      <div
        className={`flex items-center gap-2 rounded-[${borderRadius}] bg-black bg-opacity-30 px-4 py-[3px] pr-[3px]`}
        style={{
          boxShadow: `
        1px 0.5px 0px rgba(255, 255, 255, 0.7),
        -1px -1.25px 0px rgba(255, 255, 255, 0.7),
        -1px 0px 0px rgba(255, 255, 255, 0.7)
      `
        }}
      >
        <textarea
          ref={textareaRef}
          value={input}
          onChange={handleInput}
          onKeyDown={handleKeyPress}
          placeholder={placeholder}
          disabled={disabled}
          rows={1}
          className={`hide-scrollbar flex-1 resize-none border-none bg-transparent px-0 py-1 leading-[24px] text-white focus:outline-none ${disabled ? 'text-[#9BA2AB]' : 'placeholder-[#FFFFFF]'} max-h-24`}
        />
        <button
          onClick={handleSend}
          disabled={disabled || !input.trim()}
          className={`flex h-14 w-14 items-center justify-center rounded-full ${input.trim() ? 'bg-[#FE6434] text-white' : 'bg-gray-200 text-gray-400'} transition-colors`}
        >
          <Image
            src='/images/AI-msg-send.svg'
            alt='Chatbot'
            width={30}
            height={30}
          />
        </button>
      </div>
    </div>
  )
}
