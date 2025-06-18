'use client'

import React, { useState, useEffect } from 'react'
import JourneyModal from '@/app/(main)/crm/journey/_components/journey-modal/JourneyModal'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import HelpSidebar from '../helpSideBar/HelpSidebar'
import { useJourneyById, useUpdateJourney } from '@/hooks/useJourneys'
import { useParams } from 'next/navigation'
import LeftSection from './LeftSection'
import RightSection from './RightSection'
import { canActivateJourney } from './helper'
import { toast } from '@/hooks/use-toast'
import { validateJourneySettings } from '@/app/(main)/crm/journey/_components/helpers/ValidateJourneySettings'

type StatusType = 'active' | 'paused' | 'drafted' | 'completed' | 'inactive'

export const JourneyBuilderHeader = () => {
  const {
    setJourneyData,
    journeyData,
    nodes,
    edges,
    undo,
    redo,
    canUndo,
    canRedo,
    prepareJourneyPayload
  } = useJourney()
  const params = useParams()
  const journeyId = params.journeyId as string
  const { data: journey, isLoading } = useJourneyById(journeyId)
  const [isHelpOpen, setIsHelpOpen] = useState(false)
  const [modalType, setModalType] = useState<
    'none' | 'editName' | 'activate' | 'pause' | 'delete'
  >('none')
  const { mutate: updateJourney } = useUpdateJourney()

  useEffect(() => {
    if (journey) {
      setJourneyData(journey)
    }
  }, [journey, setJourneyData])

  const handleHelpClick = () => {
    setIsHelpOpen(prev => !prev)
  }

  const status = (journeyData?.status?.toLowerCase() ?? 'drafted') as StatusType
  const canActivate = React.useMemo(() => canActivateJourney(nodes), [nodes])

  const handleSaveJourney = () => {
    const payload = prepareJourneyPayload(
      nodes,
      edges,
      journeyId,
      journeyData?.name || ''
    )
    const validationError = validateJourneySettings(payload)

    if (validationError) {
      toast({
        description: validationError,
        variant: 'destructive',
        duration: 3000
      })
      return
    }

    // Include current status with the steps
    const savePayload = {
      steps: payload.steps,
      status: journeyData?.status
    }

    console.log('payload: ', savePayload)

    updateJourney(
      { journeyId, data: savePayload },
      {
        onSuccess: () => {
          toast({
            description: 'Journey saved successfully',
            variant: 'default',
            duration: 3000
          })
        },
        onError: error => {
          console.error('Failed to save journey:', error)
          toast({
            description: 'Failed to save journey. Please try again.',
            variant: 'destructive',
            duration: 3000
          })
        }
      }
    )
  }

  return (
    <>
      <div className='flex h-16 items-center justify-between border-b border-gray-200 px-6'>
        <LeftSection
          canActivate={canActivate}
          setModalType={setModalType}
          journeyName={journeyData?.name}
          isLoading={isLoading}
          status={status}
          onEditClick={() => setModalType('editName')}
          undo={undo}
          redo={redo}
          canUndo={canUndo}
          canRedo={canRedo}
        />

        <RightSection
          canActivate={canActivate}
          onHelpClick={() => setIsHelpOpen(true)}
          onActivateClick={() => {
            if (status === 'active' || status === 'completed') {
              setModalType('pause')
            } else if (
              status === 'paused' ||
              status === 'drafted' ||
              status === 'inactive'
            ) {
              setModalType('activate')
            }
          }}
          onSaveClick={handleSaveJourney}
          status={status}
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
