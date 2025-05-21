'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import JourneyModal from '../../journey/_components/JourneyModal'

// Define modal types to keep track of which modal to show
type ModalType = 'none' | 'editName' | 'activate'

const JourneyBuilderHeader = () => {
  const [modalType, setModalType] = useState<ModalType>('none')
  
  const handleEditClick = () => {
    setModalType('editName')
  }
  
  const handleActivateClick = () => {
    setModalType('activate')
  }
  
  const handleCloseModal = () => {
    setModalType('none')
  }
  
  return (
    <>
      <nav className='h-[8vh] w-full border-b border-[#E2E8F0] bg-white'>
        <div className='mx-auto h-full'>
          <div className='flex h-full items-center justify-between px-4'>
            {/* Left section with logo and journey name */}
            <div className='flex h-full items-center gap-3'>
              <Link href='/crm/journey' className='flex items-center'>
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
              </Link>

              <Image
                src={'/images/waltz-ai-logo.svg'}
                alt='Waltz AI'
                width={60}
                height={30}
                className='h-[30px]'
                priority
              />

              <div className='mx-2 h-6 border-r border-[#A7A5A5]'></div>

              <span className='text-xl font-semibold'>Journey Name</span>

              <Image
                src={'/images/edit.svg'}
                alt='Edit'
                width={60}
                height={30}
                className='h-[30px] cursor-pointer'
                priority
                onClick={handleEditClick}
              />
            </div>

            {/* Middle section with undo/redo */}
            <div className='flex h-full items-center gap-3'>
              <Image
                src={'/images/Undo.svg'}
                alt='Undo'
                width={60}
                height={30}
                className='h-[30px] cursor-pointer'
                priority
              />

              <Image
                src={'/images/Redo.svg'}
                alt='Redo'
                width={60}
                height={30}
                className='h-[30px] cursor-pointer'
                priority
              />
            </div>

            {/* Right section with action buttons */}
            <div className='flex h-full items-center gap-3'>
              <Button variant='secondary' className='rounded-[40px] px-4 py-2'>
                Help
              </Button>
              <Button 
                variant='plainBlue' 
                className='rounded-[40px] px-4 py-2'
                onClick={handleActivateClick}
              >
                Activate Journey
              </Button>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Conditionally render the modal based on the modalType */}
      {modalType !== 'none' && (
        <JourneyModal 
          type={modalType === 'editName' ? 'editName' : 'activate'} 
          onClose={handleCloseModal}
          source="journeyBuilder" // Add this prop to indicate the source
        />
      )}
    </>
  )
}

export default JourneyBuilderHeader