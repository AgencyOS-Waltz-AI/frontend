import { useState } from 'react'
import Loader from '@/components/ui/loader'
import Image from 'next/image'


import {
  ArrowsAltOutlined,
  CloseOutlined,
  ShrinkOutlined
} from '@ant-design/icons'
interface ChatHeaderProps {
  onClose: () => void
  onExpand: () => void
  isExpanded: boolean
  className?: string
  title?: string
  showNewMessage?: boolean
  showHistory?: boolean
  onNewChat?: () => void
  onShowHistory?: () => void
  loading: boolean
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({
  onClose,
  onExpand,
  isExpanded,
  className,
  title = 'Walter',
  showNewMessage = true,
  showHistory = true,
  onNewChat,
  onShowHistory,
  loading
}) => (
  <div
    className={`flex items-center justify-between ${!isExpanded && 'rounded-t-24'} border-b border-gray-500 bg-black bg-opacity-80 p-4 ${className || ''}`}
  >
    <div className='flex items-center gap-2 rounded-12 border border-gray-500 px-2 py-1'>
      <div className='flex h-8 w-8 items-center justify-center overflow-hidden rounded-full'>
        <Image
          src='/images/walter-logo.png'
          alt='AI'
          width={30}
          height={30}
          className='flex-shrink-0'
        />
      </div>
      <h3 className='font-medium text-white'>{title}</h3>
    </div>
    <div className='flex items-center gap-4'>
      {showNewMessage && (
        <Image
          src="/images/message-add-alt.svg"
          alt="New message"
          width={20}
          height={20}
          className='cursor-pointer inter text-[#1D2126]'
          style={{ filter: 'invert(13%) sepia(8%) saturate(1042%) hue-rotate(182deg) brightness(94%) contrast(13%)' }}
        />
      )}
      {showHistory && (
        <Image
          src="/images/history.svg"
          alt="History"
          width={20}
          height={20}
          className='cursor-pointer'
          style={{ filter: 'invert(13%) sepia(8%) saturate(1042%) hue-rotate(182deg) brightness(94%) contrast(13%)' }}

        />
      )}
    </div>
    <div className='h-5 w-[1px] bg-white opacity-20'></div>
    <div className='flex items-start gap-3'>
      <button
        onClick={onExpand}
        className='text-white transition-colors hover:text-gray-300'
        aria-label={isExpanded ? 'Collapse' : 'Expand'}
      >
        {/* <svg
          width='20'
          height='20'
          viewBox='0 0 24 24'
          fill='none'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path
            d='M8 3H5C3.89543 3 3 3.89543 3 5V8M21 8V5C21 3.89543 20.1046 3 19 3H16M16 21H19C20.1046 21 21 20.1046 21 19V16M3 16V19C3 20.1046 3.89543 21 5 21H8'
            stroke='white'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
        </svg> */}
        {isExpanded ? (
          <ShrinkOutlined className='text-xl text-white' />
        ) : (
          <ArrowsAltOutlined className='text-xl text-white' />
        )}
      </button>
      <div className='h-6 w-[1px] bg-white bg-opacity-10' />
      <button
        onClick={onClose}
        className='text-white transition-colors hover:text-gray-300'
      >
        <Image
          src="/images/close.svg"
          alt="Close"
          width={20}
          height={20}
          style={{ filter: 'invert(13%) sepia(8%) saturate(1042%) hue-rotate(182deg) brightness(94%) contrast(13%)' }}

        />
      </button>
    </div>
  </div>
)
