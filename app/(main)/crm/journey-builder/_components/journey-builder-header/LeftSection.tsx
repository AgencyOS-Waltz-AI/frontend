import React, { Dispatch, SetStateAction } from 'react'
import Image from 'next/image'

type ModalType = 'none' | 'editName' | 'activate'

interface LeftSectionProps {
  canActivate: boolean
  setModalType: Dispatch<SetStateAction<ModalType>>
  journeyName: string | undefined
  isLoading?: boolean
  onEditClick: () => void
}

const LeftSection: React.FC<LeftSectionProps> = ({
  canActivate,
  setModalType,
  journeyName,
  isLoading = false,
  onEditClick
}) => {
  const handleBack = () => {
    // if (canActivate) {
    //   setModalType('activate')
    //   return
    // }
    window.location.href = '/crm/journey'
  }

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