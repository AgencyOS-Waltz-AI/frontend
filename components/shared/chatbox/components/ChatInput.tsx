import React, { useState, useEffect, useRef } from 'react'

interface ChatInputProps {
  onSend: (input: string) => Promise<void>
  className?: string
  disabled?: boolean
  placeholder?: string
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSend,
  className,
  disabled,
  placeholder = 'Type a message...'
}) => {
  const [input, setInput] = useState('')
  const [textareaHeight, setTextareaHeight] = useState('h-10')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSend = () => {
    if (input.trim()) {
      onSend(input)
      setInput('')
      setTextareaHeight('h-10')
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

    if (newHeight > 40) {
      setTextareaHeight('h-auto')
    } else {
      setTextareaHeight('h-10')
    }
  }

  // Reset textarea height when input is cleared
  useEffect(() => {
    if (input === '' && textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      setTextareaHeight('h-10')
    }
  }, [input])

  return (
    <div className={`border-t bg-white${className || ''} min-h-[72px]`}>
      <div className='mt-[6px] flex items-center justify-center'>
        <textarea
          ref={textareaRef}
          value={input}
          onChange={handleInput}
          onKeyDown={handleKeyPress}
          placeholder={placeholder}
          disabled={disabled}
          className={`flex-1 resize-none rounded-lg border-none px-4 pt-[17px] text-left text-base leading-[24px] focus:outline-none ${disabled ? 'bg-gray-100 text-gray-500' : 'bg-white placeholder-gray-500'} ${textareaHeight}`}
        />

        <button
          onClick={handleSend}
          disabled={disabled || !input.trim()}
          className='flex items-center justify-center'
        >
          <img
            src='/images/send-button.svg'
            alt='Send'
            width={24}
            height={24}
          />
        </button>
      </div>
    </div>
  )
}
