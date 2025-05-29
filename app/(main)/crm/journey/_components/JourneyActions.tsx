'use client'

import { useState } from 'react'
import { useDeleteJourney, useDuplicateJourney } from '@/hooks/useJourneys'
import ActionButtons from './ActionButtons'
import MenuDropdown from './MenuDropdown'
import DeleteModal from './DeleteModal'
import JourneyModal from './journey-modal/JourneyModal'
import { JourneyModalType } from './types'

interface JourneyActionsProps {
  journeyId: string
  journeyName: string
  status: string
}

const JourneyActions = ({ journeyId, journeyName, status }: JourneyActionsProps) => {
  const [modalType, setModalType] = useState<JourneyModalType>(null)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const { mutate: deleteJourney, isLoading: isDeleting } = useDeleteJourney()
  const { mutate: duplicateJourney, isLoading: isDuplicating } = useDuplicateJourney()

  const handleDelete = () => {
    deleteJourney(journeyId, {
      onSuccess: () => setShowDeleteModal(false),
      onError: error => console.error('Failed to delete journey:', error)
    })
  }

  const handleDuplicate = () => {
    duplicateJourney(journeyId, {
      onError: error => console.error('Failed to duplicate journey:', error)
    })
  }

  return (
    <>
      <div className='flex items-center gap-3'>
        <ActionButtons status={status} setModalType={setModalType} />
        <MenuDropdown
          onEdit={() => setModalType('editName')}
          onDuplicate={handleDuplicate}
          onDelete={() => setShowDeleteModal(true)}
          isDuplicating={isDuplicating}
        />
      </div>

      {showDeleteModal && (
        <DeleteModal
          journeyName={journeyName}
          onClose={() => setShowDeleteModal(false)}
          onDelete={handleDelete}
          isDeleting={isDeleting}
        />
      )}

      <JourneyModal
        type={modalType}
        onClose={() => setModalType(null)}
        journeyId={journeyId}
        currentName={journeyName}
      />
    </>
  )
}

export default JourneyActions