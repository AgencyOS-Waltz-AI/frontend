'use client'

import React, { Dispatch, SetStateAction } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

type ModalType = 'none' | 'editName' | 'activate' | 'pause' | 'delete'
type StatusType = 'active' | 'paused' | 'drafted' | 'inactive' | 'completed'

interface LeftSectionProps {
  canActivate: boolean
  setModalType: Dispatch<SetStateAction<ModalType>>
  journeyName: string | undefined
  isLoading?: boolean
  onEditClick: () => void
  status?: StatusType
}

const badgeStyles: Partial<Record<StatusType, { bg: string; text: string }>> = {
  active: {
    bg: 'bg-[#A4DE1B]',
    text: 'text-black'
  },
  paused: {
    bg: 'bg-[#9B56FE]',
    text: 'text-white'
  },
  drafted: {
    bg: 'bg-yellow-100',
    text: 'text-yellow-700'
  },
  inactive: {
    bg: 'bg-gray-200',
    text: 'text-gray-700'
  },
  completed: {
    bg: 'bg-blue-100',
    text: 'text-blue-700'
  }
}

const badgeText = (status: StatusType) => {
  switch (status) {
    case 'active':
      return 'Active'
    case 'paused':
      return 'Paused'
    case 'drafted':
      return 'Drafted'
    case 'inactive':
      return 'Inactive'
    case 'completed':
      return 'Completed'
  }
}

const LeftSection: React.FC<LeftSectionProps> = ({
  canActivate,
  setModalType,
  journeyName,
  isLoading = false,
  onEditClick,
  status
}) => {
  const router = useRouter()

  const handleBack = () => {
    router.push('/crm/journey')
  }

  const badgeStyle = status ? badgeStyles[status] : undefined
  const badgeClass = badgeStyle
    ? `ml-3 min-w-[75px] h-6 rounded-full px-4 flex items-center justify-center font-inter font-medium text-[14px] leading-4 ${badgeStyle.bg} ${badgeStyle.text}`
    : ''

  return (
    <div className='flex h-full items-center gap-3'>
      <button className='flex items-center' onClick={handleBack}>
        <div className='flex items-center justify-center rounded-full border-2 border-[#EDEDED] px-4 py-1'>
          <Image
            src='/images/arrow-left-journey.svg'
            alt='Back Arrow'
            width={30}
            height={30}
            className='h-[30px]'
            priority
          />
        </div>
      </button>

      <Image
        src='/images/waltz-ai-logo.svg'
        alt='Waltz AI'
        width={60}
        height={30}
        className='h-[30px]'
        priority
      />
      <div className='mx-2 h-6 border-r border-[#A7A5A5]'></div>

      {!isLoading && status && badgeStyle && (
        <span className={badgeClass}>{badgeText(status)}</span>
      )}

      <span className='text-xl font-semibold'>
        {isLoading ? 'Loading...' : journeyName || 'Journey Name'}
      </span>

      <Image
        src='/images/edit.svg'
        alt='Edit'
        width={60}
        height={30}
        className='h-[30px] cursor-pointer'
        priority
        onClick={onEditClick}
      />
    </div>
  )
}

export default LeftSection
