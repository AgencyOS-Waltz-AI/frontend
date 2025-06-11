import React from 'react'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/classMerge'
import { useUpdateJourney } from '@/hooks/useJourneys'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { toast } from '@/hooks/use-toast'

interface ModalActionsProps {
  isEdit: boolean
  isJourneyBuilder: boolean
  type: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  modalProps: any
  onClose: () => void
  journeyId?: string
  journeyName?: string
}

export const ModalActions: React.FC<ModalActionsProps> = ({
  isEdit,
  isJourneyBuilder,
  type,
  modalProps,
  onClose,
  journeyId,
  journeyName
}) => {
  const { mutate: updateJourney, isLoading: isActivating } = useUpdateJourney()
  const { nodes, edges, prepareJourneyPayload } = useJourney()

  const handleEditSubmit = () => {
    if (!journeyId || !journeyName?.trim()) return
    updateJourney(
      { journeyId, data: { name: journeyName.trim() } },
      {
        onSuccess: () => onClose(),
        onError: error => console.error('Failed to update journey name:', error)
      }
    )
  }

  const handleStatusUpdate = () => {
    if (!journeyId) return

    const statusMap = {
      pause: 'PAUSED',
      activate: 'ACTIVE',
      deactivate: 'INACTIVE'
    }

    const status = statusMap[type as keyof typeof statusMap]
    if (!status) return

    updateJourney(
      { journeyId, data: { status } },
      {
        onSuccess: () => onClose(),
        onError: error =>
          console.error('Failed to update journey status:', error)
      }
    )
  }

  const handleActivate = () => {
    if (!journeyId) return

    const payload = isJourneyBuilder
      ? prepareJourneyPayload(nodes, edges, journeyId, journeyName!)
      : { status: 'ACTIVE' }

      console.log('payload: ', payload)

    updateJourney(
      {
        journeyId,
        data: payload
      },
      {
        onSuccess: () => {
          toast({
            description: 'Journey activated successfully',
            variant: 'default',
            duration: 3000
          })
          onClose()
        },
        onError: error => {
          toast({
            description: 'Failed to activate journey',
            variant: 'destructive',
            duration: 3000
          })
          console.error('Failed to activate journey:', error)
        }
      }
    )
  }

  if (type === 'activate') {
    return (
      <div className='flex justify-end gap-3'>
        <Button
          variant='ghost'
          className='rounded-[48px] px-6 py-2'
          onClick={onClose}
          disabled={isActivating}
        >
          Cancel
        </Button>
        <Button
          variant='primary'
          className='rounded-[48px] px-6 py-2'
          onClick={handleActivate}
          disabled={isActivating}
        >
          {isActivating ? 'Activating...' : 'Activate'}
        </Button>
      </div>
    )
  }

  if (isEdit) {
    return (
      <div className='flex justify-end gap-4'>
        <button
          onClick={onClose}
          className='rounded-full px-6 py-2 text-gray-600 hover:bg-gray-100'
        >
          Cancel
        </button>
        <button
          onClick={handleEditSubmit}
          disabled={isActivating}
          className='rounded-full bg-blue-600 px-6 py-2 text-white hover:bg-blue-700 disabled:opacity-50'
        >
          {isActivating ? 'Updating...' : 'Update'}
        </button>
      </div>
    )
  }

  return (
    <div className='flex justify-end gap-3'>
      <Button variant='plain' className='rounded-[40px] px-4' onClick={onClose}>
        {isJourneyBuilder ? 'Back to editor' : 'Cancel'}
      </Button>
      <Button
        variant={type !== 'deactivate' ? 'plainBlue' : undefined}
        className={cn(
          'rounded-[40px]',
          type === 'deactivate' && 'bg-[#FF5C39] text-white hover:bg-[#e25432]'
        )}
        onClick={handleStatusUpdate}
        disabled={isActivating}
      >
        {isActivating ? 'Updating...' : modalProps?.confirmText}
      </Button>
    </div>
  )
}
