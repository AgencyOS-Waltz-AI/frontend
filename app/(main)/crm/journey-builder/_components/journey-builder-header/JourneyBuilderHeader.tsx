'use client'

import React, { useState, useEffect } from 'react'
import JourneyModal from '@/app/(main)/crm/journey/_components/journey-modal/JourneyModal'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import HelpSidebar from '../helpSideBar/HelpSidebar'
import { useJourneyById, useUpdateJourney } from '@/hooks/useJourneys'
import { useParams, useRouter } from 'next/navigation'
import LeftSection from './LeftSection'
import RightSection from './RightSection'
import { canActivateJourney } from './helper'
import { toast } from '@/hooks/use-toast'
import { validateJourneySettings } from '@/app/(main)/crm/journey/_components/helpers/ValidateJourneySettings'
import UnsavedChangesModal from '../journey-builder-header/UnsavedChangesModal'
import { hasUnsavedNodeChanges, getUnsavedNodeIds } from './helpers'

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
    'none' | 'editName' | 'activate' | 'pause' | 'delete' | 'unsaved'
  >('none')
  const { mutate: updateJourney } = useUpdateJourney()
  const router = useRouter()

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
          // Update journeyData.steps to match current nodes/edges after save
          setJourneyData({
            ...journeyData!,
            steps: payload.steps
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

  // Compare current nodes to saved journeyData.steps.nodes (only check for added/removed nodes)
  const savedNodes = journeyData?.steps?.nodes || []
  const currentNodes = nodes || []
  const hasUnsavedChanges = React.useCallback(() => {
    return hasUnsavedNodeChanges(savedNodes, currentNodes)
  }, [savedNodes, currentNodes])

  // Generate unsaved steps (added nodes)
  const unsavedSteps = React.useCallback(() => {
    const unsavedNodeIds = getUnsavedNodeIds(savedNodes, currentNodes)
    return currentNodes
      .filter(n => unsavedNodeIds.includes(n.id))
      .map(n => `${n.type}: ${n.data?.label || n.id}`)
  }, [savedNodes, currentNodes])

  // Handle back navigation with unsaved changes check
  const handleBackClick = () => {
    if (hasUnsavedChanges()) {
      setModalType('unsaved')
    } else {
      router.push('/crm/journey')
    }
  }

  // Handle modal confirm/cancel
  const handleUnsavedConfirm = () => {
    setModalType('none')
    router.push('/crm/journey')
  }
  const handleUnsavedCancel = () => {
    setModalType('none')
  }

  return (
    <>
      <div className='flex h-16 items-center justify-between border-b border-gray-200 px-6'>
        <LeftSection
          // canActivate={canActivate}
          // setModalType={setModalType}
          journeyName={journeyData?.name}
          isLoading={isLoading}
          status={status}
          onEditClick={() => setModalType('editName')}
          undo={undo}
          redo={redo}
          canUndo={canUndo}
          canRedo={canRedo}
          onBackClick={handleBackClick}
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

      {modalType !== 'none' && modalType !== 'unsaved' && (
        <JourneyModal
          type={modalType}
          onClose={() => setModalType('none')}
          source='journeyBuilder'
          journeyId={journeyId}
          currentName={journeyData?.name}
        />
      )}

      {modalType === 'unsaved' && (
        <UnsavedChangesModal
          open={modalType === 'unsaved'}
          onConfirm={handleUnsavedConfirm}
          onCancel={handleUnsavedCancel}
          unsavedSteps={unsavedSteps()}
        />
      )}

      {isHelpOpen && (
        <HelpSidebar open={isHelpOpen} onOpenChange={handleHelpClick} />
      )}
    </>
  )
}

export default JourneyBuilderHeader
