'use client'

import React, { useState, useEffect } from 'react'
// import Image from 'next/image'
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
  const { setJourneyData, journeyData } = useJourney()
  const [isHelpOpen, setIsHelpOpen] = useState(false)
  type ModalType = 'none' | 'editName' | 'activate' | 'pause' | 'delete'
  const [modalType, setModalType] = useState<ModalType>('none')
  const { nodes } = useJourney()

  useEffect(() => {
    if (journey) {
      setJourneyData(journey)
    }
  }, [journey, setJourneyData])

  const handleHelpClick = () => {
    setIsHelpOpen(prev => !prev)
  }
  const allowedStatuses = ['active', 'paused', 'drafted'] as const
  type StatusType = typeof allowedStatuses[number]

  const data = journeyData || {
    name: '',
    status: 'paused' as StatusType,
    id: journeyId,
    createdAt: new Date(),
    updatedAt: new Date(),
  }


  const status: StatusType =
    allowedStatuses.includes(data.status as StatusType)
      ? (data.status as StatusType)
      : 'active';

  const canActivate = canActivateJourney(nodes);

  return (
    <>
      <div className="flex h-16 items-center justify-between border-b border-gray-200 px-6">
        <LeftSection
          canActivate={canActivate}
          setModalType={setModalType}
          journeyName={journeyData?.name}
          isLoading={isLoading}
          status={status}
          onEditClick={() => setModalType('editName')}
        />
        <RightSection
          canActivate={canActivate}
          onHelpClick={() => setIsHelpOpen(true)}
          onActivateClick={() => {
            if (status === 'active') {
              setModalType('pause');
            } else if (status === 'paused') {
              setModalType('activate');
            }
          }}
          status={status}
        />
      </div>

      {modalType !== 'none' && (
        <JourneyModal
          type={modalType}
          onClose={() => setModalType('none')}
          source="journeyBuilder"
          journeyId={journeyId}
          currentName={journeyData?.name}
        />
      )}
      {isHelpOpen && (
        <HelpSidebar open={isHelpOpen} onOpenChange={handleHelpClick} />
      )}
    </>
  );
}

export default JourneyBuilderHeader
