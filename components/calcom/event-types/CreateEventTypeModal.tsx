import React from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { IEventType, TCreateEventForm } from '../types/event'
import Label from '@/components/ui/Label'
import { useCal } from '../UnifiedCalProvider'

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
              onChange={e => {
                const newTitle = e.target.value
                setCreateForm({
                  ...createForm,
                  title: newTitle,
                  hasEditedSlug: false
                })
              }}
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
                const newSlug = e.target.value
                  .toLowerCase()
                  .replace(/[^a-z0-9-]+/g, '-')
                setCreateForm({
                  ...createForm,
                  slug: newSlug,
                  hasEditedSlug: true
                })
              }}
              className='min-w-0 flex-1 border-0 bg-transparent text-sm outline-none focus:ring-0 sm:text-base'
            />
          </div>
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
            <Label text='Duration' className='text-xs font-medium sm:text-sm' />
            <input
              type='number'
              id='event-type-duration'
              placeholder='15'
              value={createForm.duration}
              onChange={e =>
                setCreateForm({
                  ...createForm,
                  duration: e.target.value
                })
              }
              className='mt-1 w-full rounded-lg border border-[#d3d6da] px-3 py-1.5 text-sm focus:border-[#b8bbc0] focus:ring-[#d3d6da]/30 sm:px-4 sm:py-2 sm:text-base'
            />
          </div>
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
            disabled={creating || !createForm.title.trim()}
          >
            Continue
          </Button>
        </div>
      </div>
    </Modal>
  )
}
