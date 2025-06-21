import React from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { IEventType, TCreateEventForm } from '../types/event'
import Label from '@/components/ui/Label'
import { useCal } from '../UnifiedCalProvider'
import { processSlug, validateSlug } from '../utils/slugUtils'
import { processDuration, validateDuration } from '../utils/durationUtils'

interface CreateEventTypeModalProps {
  show: boolean
  onClose: () => void
  onSubmit: () => void
  createForm: TCreateEventForm
  setCreateForm: (form: TCreateEventForm) => void
  duplicateEvent: IEventType | null
  creating: boolean
}

export default function CreateEventTypeModal({
  show,
  onClose,
  onSubmit,
  createForm,
  setCreateForm,
  duplicateEvent,
  creating
}: CreateEventTypeModalProps) {
  const { sanatizeUserName } = useCal()

  // Get validation states using utilities
  const slugValidation = validateSlug(createForm.slug)
  const durationValidation = validateDuration(createForm.duration)
  const isSlugValid = !slugValidation
  const isDurationValid = !durationValidation
  const isFormValid = createForm.title.trim() && isSlugValid && isDurationValid

  // Duration input handlers using useCallback
  const handleDurationKeyDown = React.useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      // Allow: backspace, delete, tab, escape, enter, and navigation keys
      if ([8, 9, 27, 13, 46, 37, 38, 39, 40].includes(e.keyCode)) {
        return
      }
      // Allow only digits (0-9)
      if (!/[0-9]/.test(e.key)) {
        e.preventDefault()
      }
    },
    []
  )

  const handleDurationPaste = React.useCallback(
    (e: React.ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault()
      const pastedText = e.clipboardData.getData('text')
      const { processedDuration } = processDuration(pastedText)
      if (processedDuration) {
        setCreateForm({
          ...createForm,
          duration: processedDuration
        })
      }
    },
    [setCreateForm, createForm]
  )

  const handleDurationChange = React.useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value
      const { processedDuration } = processDuration(value)
      setCreateForm({
        ...createForm,
        duration: processedDuration
      })
    },
    [setCreateForm, createForm]
  )

  if (!show) return null

  return (
    <Modal
      onClose={onClose}
      title={duplicateEvent ? 'Duplicate Event Type' : 'Add a new event type'}
      className='max-w-[95%] sm:max-w-[90%] md:max-w-lg'
      headerClassName='[&_h3]:!text-lg sm:[&_h3]:!text-xl'
      hideHeaderMargin={true}
    >
      <div className='mt-4 flex flex-col gap-3 sm:mt-6 sm:gap-4 md:mt-9'>
        <div>
          <div className='mb-2 text-xs text-[#5C6167] sm:text-sm'>
            Create a new event type for people to book times with.
          </div>
          <div className='relative'>
            <Label text='Title' className='text-xs font-medium sm:text-sm' />
            <input
              type='text'
              id='event-type-title'
              placeholder='Quick Chat'
              value={createForm.title}
              onChange={e =>
                setCreateForm({
                  ...createForm,
                  title: e.target.value,
                  hasEditedSlug: false
                })
              }
              className='mt-1 w-full rounded-lg border border-[#d3d6da] px-3 py-1.5 text-sm focus:border-[#b8bbc0] focus:ring-[#d3d6da]/30 sm:px-4 sm:py-2 sm:text-base'
            />
          </div>
        </div>
        <div>
          <Label text='URL' className='text-xs font-medium sm:text-sm' />
          <div className='flex w-full flex-col items-stretch rounded-lg border border-[#d3d6da] px-3 py-1.5 sm:flex-row sm:items-center sm:px-4 sm:py-2'>
            <span className='overflow-x-auto break-all text-xs text-gray-500 sm:whitespace-nowrap sm:break-normal sm:text-sm'>
              {window.location.origin}/cal/{sanatizeUserName}/
            </span>
            <input
              type='text'
              id='event-type-slug'
              placeholder=''
              value={createForm.slug}
              onChange={e => {
                const rawSlug = e.target.value
                const { processedSlug } = processSlug(rawSlug)
                setCreateForm({
                  ...createForm,
                  slug: processedSlug,
                  hasEditedSlug: true
                })
              }}
              className={`min-w-0 flex-1 border-0 bg-transparent text-sm outline-none focus:ring-0 sm:text-base ${
                !isSlugValid ? 'text-red-500' : ''
              }`}
            />
          </div>
          {!isSlugValid && createForm.slug && (
            <p className='mt-1 text-xs text-red-500'>{slugValidation}</p>
          )}
        </div>
        <div>
          <div className='relative'>
            {/* <Label text='Description' className='text-xs font-medium sm:text-sm' /> */}
            <textarea
              id='event-type-description'
              placeholder='A quick video meeting'
              value={createForm.description}
              onChange={e =>
                setCreateForm({
                  ...createForm,
                  description: e.target.value
                })
              }
              className='mt-1 w-full rounded-lg border border-[#d3d6da] px-3 py-1.5 text-sm focus:border-[#b8bbc0] focus:ring-[#d3d6da]/30 sm:px-4 sm:py-2 sm:text-base'
            />
          </div>
        </div>
        <div>
          <div className='relative'>
            <Label
              text='Duration (minutes)'
              className='text-xs font-medium sm:text-sm'
            />
            <input
              type='number'
              id='event-type-duration'
              placeholder='15'
              min='1'
              value={createForm.duration}
              onKeyDown={handleDurationKeyDown}
              onPaste={handleDurationPaste}
              onChange={handleDurationChange}
              className={`mt-1 w-full rounded-lg border border-[#d3d6da] px-3 py-1.5 text-sm focus:border-[#b8bbc0] focus:ring-[#d3d6da]/30 sm:px-4 sm:py-2 sm:text-base ${
                !isDurationValid ? 'border-red-500' : ''
              }`}
            />
          </div>
          {!isDurationValid && (
            <p className='mt-1 text-xs text-red-500'>{durationValidation}</p>
          )}
        </div>
        <div className='mt-3 flex justify-end gap-2 sm:mt-4 sm:gap-3'>
          <Button
            variant='clear'
            size='primary'
            className='px-3 py-1 text-sm sm:px-4 sm:py-1.5 sm:text-base'
            onClick={onClose}
            disabled={creating}
          >
            Cancel
          </Button>
          <Button
            variant='primary'
            size='primary'
            className='px-3 py-1 text-sm sm:px-4 sm:py-1.5 sm:text-base'
            onClick={onSubmit}
            disabled={creating || !isFormValid}
          >
            Continue
          </Button>
        </div>
      </div>
    </Modal>
  )
}
