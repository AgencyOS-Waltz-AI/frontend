import React from 'react'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/classMerge'
import { useUpdateJourney } from '@/hooks/useJourneys'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { toast } from '@/hooks/use-toast'
import { validateJourneySettings } from '../helpers/ValidateJourneySettings'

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

const CancelButton: React.FC<{
  onClick: () => void
  disabled?: boolean
  text?: string
  variant?: 'ghost' | 'secondary' | 'plain'
  className?: string
}> = ({ onClick, disabled, text = 'Cancel', variant = 'ghost', className }) => (
  <Button
    variant={variant}
    className={className || 'rounded-[48px] px-6 py-2'}
    onClick={onClick}
    disabled={disabled}
  >
    {text}
  </Button>
)

const ActionButton: React.FC<{
  onClick: () => void
  disabled?: boolean
  loading?: boolean
  loadingText?: string
  text: string
  variant?: 'primary' | 'secondary' | 'ghost' | 'plain' | 'plainBlue' | 'danger'
  className?: string
  asButton?: boolean
}> = ({
  onClick,
  disabled,
  loading,
  loadingText,
  text,
  variant = 'primary',
  className,
  asButton = false
}) =>
  asButton ? (
    <button onClick={onClick} disabled={disabled} className={className}>
      {loading ? loadingText : text}
    </button>
  ) : (
    <Button
      variant={variant}
      className={className}
      onClick={onClick}
      disabled={disabled}
    >
      {loading ? loadingText : text}
    </Button>
  )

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
  const {
    nodes,
    edges,
    prepareJourneyPayload,
    updateJourneyName,
    updateJourneyStatus,
    setJourneyData,
    journeyData
  } = useJourney()

  const handleEditSubmit = () => {
    if (!journeyId || !journeyName?.trim()) return
    updateJourney(
      { journeyId, data: { name: journeyName.trim() } },
      {
        onSuccess: () => {
          updateJourneyName(journeyName.trim())
          toast({
            description: 'Journey name updated successfully',
            variant: 'default',
            duration: 3000
          })
          onClose()
        },
        onError: error => {
          toast({
            description: 'Failed to update journey name',
            variant: 'destructive',
            duration: 3000
          })
          console.error('Failed to update journey name:', error)
        }
      }
    )
  }

  const handleStatusUpdate = () => {
    if (!journeyId) return

    const statusMap = {
      pause: 'PAUSED',
      activate: 'ACTIVE',
      inactive: 'INACTIVE'
    }

    const status = statusMap[type as keyof typeof statusMap]
    if (!status) return

    updateJourney(
      { journeyId, data: { status } },
      {
        onSuccess: () => {
          updateJourneyStatus(status)
          onClose()
        },
        onError: error =>
          console.error('Failed to update journey status:', error)
      }
    )
  }

  const handleActivate = () => {
    if (!journeyId) return

    if (isJourneyBuilder) {
      // Full payload with steps, etc.
      if (!journeyName) return
      const payload = prepareJourneyPayload(
        nodes,
        edges,
        journeyId,
        journeyName
      )
      const validationError = validateJourneySettings(payload)

      if (validationError) {
        toast({
          variant: 'destructive',
          description: validationError
        })
        return
      }

      updateJourney(
        { journeyId, data: { ...payload, status: 'ACTIVE' } },
        {
          onSuccess: () => {
            updateJourneyStatus('ACTIVE')
            setJourneyData({
              ...journeyData!,
              steps: payload.steps,
              status: 'ACTIVE'
            })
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
    } else {
      // Only update status
      updateJourney(
        { journeyId, data: { status: 'ACTIVE' } },
        {
          onSuccess: () => {
            updateJourneyStatus('ACTIVE')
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
  }

  if (type === 'activate') {
    return (
      <div className='flex justify-end gap-3'>
        <CancelButton
          onClick={onClose}
          disabled={isActivating}
          variant='secondary'
        />
        <ActionButton
          onClick={handleActivate}
          disabled={isActivating}
          loading={isActivating}
          loadingText='Activating...'
          text='Activate Journey'
          variant='primary'
          className='rounded-[48px] px-6 py-2'
        />
      </div>
    )
  }

  if (type === 'pause') {
    return (
      <div className='flex justify-end gap-3'>
        <CancelButton
          onClick={onClose}
          disabled={isActivating}
          variant='secondary'
        />
        <ActionButton
          onClick={handleStatusUpdate}
          disabled={isActivating}
          loading={isActivating}
          loadingText='Pausing...'
          text='Pause Journey'
          variant='primary'
          className='rounded-[48px] bg-[#FE6434] px-6 py-2'
        />
      </div>
    )
  }

  if (isEdit) {
    return (
      <div className='flex justify-end gap-4'>
        <CancelButton onClick={onClose} text='Cancel' variant='secondary' />
        <ActionButton
          onClick={handleEditSubmit}
          disabled={isActivating}
          loading={isActivating}
          loadingText='Updating...'
          text='Update'
          asButton
          className='rounded-full bg-[#FE6434] px-6 py-2 text-white disabled:opacity-50'
        />
      </div>
    )
  }

  return (
    <div className='flex justify-end gap-3'>
      <CancelButton
        onClick={onClose}
        text={isJourneyBuilder ? 'Back to editor' : 'Cancel'}
        variant='secondary'
        className='rounded-[40px] px-4'
      />
      <ActionButton
        onClick={handleStatusUpdate}
        disabled={isActivating}
        loading={isActivating}
        loadingText='Updating...'
        text={modalProps?.confirmText}
        className={cn(
          'rounded-[40px]',
          type === 'inactive' &&
            'bg-[#EB0004] px-6 py-2 text-white disabled:opacity-50'
        )}
      />
    </div>
  )
}
