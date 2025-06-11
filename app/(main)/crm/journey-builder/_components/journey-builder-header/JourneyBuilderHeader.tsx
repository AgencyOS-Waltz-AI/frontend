'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import JourneyModal from '@/app/(main)/crm/journey/_components/journey-modal/JourneyModal'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import HelpSidebar from '../helpSideBar/HelpSidebar'
import { useJourneyById } from '@/hooks/useJourneys'
import { useParams } from 'next/navigation'
import LeftSection from './LeftSection'
import RightSection from './RightSection'
import { canActivateJourney } from './helper'

export const JourneyBuilderHeader = () => {
  const params = useParams()
  const journeyId = params.journeyId as string
  const { data: journey, isLoading } = useJourneyById(journeyId)
  const { setJourneyData, journeyData, undo, redo, canUndo, canRedo } = useJourney()
  const [isHelpOpen, setIsHelpOpen] = useState(false)
  const [modalType, setModalType] = useState<'none' | 'editName' | 'activate'>(
    'none'
  )
  const { nodes } = useJourney()

  useEffect(() => {
    if (journey) {
      setJourneyData(journey)
    }
  }, [journey, setJourneyData])

  const handleHelpClick = () => {
    setIsHelpOpen(prev => !prev)
  }

  const canActivate = React.useMemo(() => canActivateJourney(nodes), [nodes])

  return (
    <>
      <div className='flex h-16 items-center justify-between border-b border-gray-200 px-6'>
        <LeftSection
          canActivate={canActivate}
          setModalType={setModalType}
          journeyName={journeyData?.name}
          isLoading={isLoading}
          onEditClick={() => setModalType('editName')}
        />
         <div className='flex items-center gap-4'>
          <button 
            onClick={undo}
            disabled={!canUndo}
            className={`hover:bg-gray-100 p-2 rounded-md transition-colors ${!canUndo ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <Image src='/images/undo.svg' alt='Undo' width={24} height={24} />
          </button>
          <button 
            onClick={redo}
            // disabled={!canRedo}
            className={`hover:bg-gray-100 p-2 rounded-md transition-colors ${!canRedo ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <Image src='/images/redo.svg' alt='Redo' width={24} height={24} />
          </button>
        </div>

        <RightSection
          canActivate={canActivate}
          onHelpClick={() => setIsHelpOpen(true)}
          onActivateClick={() => setModalType('activate')}
        />
      </div>

      {modalType !== 'none' && (
        <JourneyModal
          type={modalType}
          onClose={() => setModalType('none')}
          source='journeyBuilder'
          journeyId={journeyId}
          currentName={journeyData?.name}
        />
      )}
      {isHelpOpen && (
        <HelpSidebar open={isHelpOpen} onOpenChange={handleHelpClick} />
      )}
    </>
  )
}

export default JourneyBuilderHeader
