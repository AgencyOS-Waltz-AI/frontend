'use client'

import React, { useState } from 'react'
import Image from 'next/image'
// import Link from 'next/link'
import Button from '@/components/ui/Button'
import JourneyModal from '../../journey/_components/JourneyModal'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import HelpSidebar from './helpSideBar/HelpSidebar'

// Define modal types to keep track of which modal to show
type ModalType = 'none' | 'editName' | 'activate'

const JourneyBuilderHeader = () => {
  const [isHelpOpen, setIsHelpOpen] = useState(false)
  const [modalType, setModalType] = useState<ModalType>('none')
  const { nodes } = useJourney()

  // Check if there's at least one node and the first non-placeholder node is a trigger
  const canActivate = React.useMemo(() => {
    if (nodes.length === 0) return false

    // Check for placeholder, if it exists, journey isn't ready
    const hasPlaceholder = nodes.some(
      node => node.data?.isPlaceholder || node.id === 'trigger-placeholder'
    )

    // If there's no placeholder, then check if the first real node is a trigger
    if (!hasPlaceholder) {
      // Sort nodes by vertical position to find the top-most
      const sortedNodes = [...nodes].sort((a, b) => a.position.y - b.position.y)
      // Find the first non-exit node (should be the top-most node)
      const firstRealNode = sortedNodes.find(node => node.type !== 'exitNode')

      return firstRealNode?.type === 'triggerNode'
    }

    return false
  }, [nodes])

  const handleEditClick = () => {
    setModalType('editName')
  }

  const handleActivateClick = () => {
    setModalType('activate')
  }

  const handleCloseModal = () => {
    setModalType('none')
  }

  const handleBack = () => {
    if (canActivate) {
      setModalType('activate')
      return
    }
    window.location.href = '/crm/journey'
  }

  const handleHelpClick = () => {
    setIsHelpOpen(prev => !prev)
  }

  return (
    <>
      <nav className='h-[8vh] w-full border-b border-[#E2E8F0] bg-white'>
        <div className='mx-auto h-full'>
          <div className='flex h-full items-center justify-between px-4'>
            {/* Left section with logo and journey name */}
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
              <Button variant='secondary' className='rounded-[40px] px-4 py-2' onClick={handleHelpClick}>
                Help
              </Button>
              <Button
                variant='plainBlue'
                className='rounded-[40px] px-4 py-2'
                disabled={!canActivate}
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
          source='journeyBuilder' // Add this prop to indicate the source
        />
      )}
      {isHelpOpen && <HelpSidebar open={isHelpOpen} onOpenChange={handleHelpClick} />}
    </>
  )
}

export default JourneyBuilderHeader
