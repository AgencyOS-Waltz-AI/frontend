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
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({
  onClose,
  onExpand,
  isExpanded,
  className,
  title = 'Walter'
}) => (
  <div
    className={`flex items-center justify-between ${!isExpanded && 'rounded-t-24'} p-4 ${className || ''}`}
  >
    <div className='flex items-center gap-2 rounded-12 py-1'>
      <div className='flex items-center justify-center overflow-hidden rounded-full'>
        <Image
          src='/images/walter-logo.png'
          alt='AI'
          width={26}
          height={26}
          className='flex-shrink-0'
          loading='eager'
        />
      </div>
      <h3 className='font-medium text-white'>{title}</h3>
    </div>
    <div className='flex items-start gap-3'>
      <button
        onClick={onExpand}
        className='text-white transition-colors hover:text-gray-300'
        aria-label={isExpanded ? 'Collapse' : 'Expand'}
      >
        {isExpanded ? (
          <ShrinkOutlined className='text-xl text-white' />
        ) : (
          <ArrowsAltOutlined className='text-xl text-white' />
        )}
      </button>
      <div className='h-6 w-[1px] bg-white bg-opacity-30' />

      <button
        onClick={onClose}
        className='text-white transition-colors hover:text-gray-600'
      >
        <CloseOutlined className='text-xl text-white' />
      </button>
    </div>
  </div>
)
