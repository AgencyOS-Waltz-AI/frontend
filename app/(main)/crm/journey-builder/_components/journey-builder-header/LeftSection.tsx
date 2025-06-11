import React, { Dispatch, SetStateAction } from 'react'
import Image from 'next/image'

type ModalType = 'none' | 'editName' | 'activate' | 'pause'|'delete'

interface LeftSectionProps {
  canActivate: boolean
  setModalType: Dispatch<SetStateAction<ModalType>>
  journeyName: string | undefined
  isLoading?: boolean
  onEditClick: () => void
  status: 'active' | 'paused' | 'drafted'
}

const badgeStyles: Record<
  'active' | 'paused' | 'drafted',
  { bg: string; text: string }
> = {
  active: {
    bg: 'bg-green-100',
    text: 'text-green-900'
  },
  paused: {
    bg: 'bg-[#9B56FE]',
    text: 'text-white'
  },
  drafted: {
    bg: 'bg-yellow-100',
    text: 'text-yellow-700'
  }
}

const badgeText = (status: 'active' | 'paused' | 'drafted') => {
  if (status === 'active') return 'Active'
  if (status === 'drafted') return 'Drafted'
  return 'Paused'
}

const LeftSection: React.FC<LeftSectionProps> = ({
  canActivate,
  setModalType,
  journeyName,
  isLoading = false,
  onEditClick,
  status
}) => {
  const handleBack = () => {
    if (status === 'active') {
      setModalType('activate')
      return
    }
    if (status === 'paused') {
      setModalType('pause')
      return
    }
    window.location.href = '/crm/journey'
  }

  const badgeClass = `ml-3 min-w-[75px] h-6 rounded-full px-4 flex items-center justify-center font-inter font-medium text-[14px] leading-4 ${badgeStyles[status].bg} ${badgeStyles[status].text}`

  return (
    <div className='flex h-full items-center gap-3'>
      <button className='flex items-center' onClick={handleBack}>
        <div className='flex items-center justify-center rounded-full border-2 border-[#EDEDED] px-4 py-1'>
          <Image
            src={'/images/arrow-left-journey.svg'}
            alt='Back Arrow'
            width={30}
            height={30}
            className='h-[30px]'
            priority
          />
        </div>
      </button>

      <Image
        src={'/images/waltz-ai-logo.svg'}
        alt='Waltz AI'
        width={60}
        height={30}
        className='h-[30px]'
        priority
      />

      <div className='mx-2 h-6 border-r border-[#A7A5A5]'></div>
      {(status === 'paused' || status === 'active') && !canActivate && (
        <span className={badgeClass}>
          {badgeText(status)}
        </span>
      )}
      <span className='text-xl font-semibold'>
        {isLoading ? 'Loading...' : journeyName || 'Journey Name'}
      </span>
      <Image
        src={'/images/edit.svg'}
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