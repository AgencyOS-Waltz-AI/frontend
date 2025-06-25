'use client'

import React, { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { JourneyModalType } from './types'
import { cn } from '@/lib/classMerge'

interface ModalContentProps {
  type: JourneyModalType
  onClose: () => void
  source?: 'journeyPage' | 'journeyBuilder'
}

const contentMap = {
  activate: {
    title: 'Activate journey',
    description:
      'New contacts matching your triggers will enter the journey. You can pause or inactivate the journey as needed.',
    confirmText: 'Activate journey'
  },
  pause: {
    title: 'Pause journey',
    description:
      'No new contacts will be admitted into the journey, and existing contacts will proceed through each step until completion. To permit the entry of new contacts, please activate your journey. Do you really want to pause your journey?',
    confirmText: 'Pause journey'
  },
  inactive: {
    title: 'Inactivate journey',
    description:
      'No new contacts will be admitted into the journey until you enable it, and all contacts currently in the journey will be inactivated from it. Do you really want to inactivate this journey?',
    confirmText: 'Inactivete journey'
  }
}

const JourneyModal: React.FC<ModalContentProps> = ({
  type,
  onClose,
  source = 'journeyPage'
}) => {
  const [journeyName, setJourneyName] = useState('')
  if (!type) return null

  const isEdit = type === 'editName'
  const modalProps = !isEdit ? contentMap[type] : null
  const isJourneyBuilder = source === 'journeyBuilder'

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent
        hideCloseButton
        className='!rounded-[16px] sm:max-w-[500px]'
      >
        <button
          onClick={onClose}
          className='absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 transition hover:bg-gray-200'
          aria-label='Close'
        >
          <svg
            xmlns='http://www.w3.org/2000/svg'
            className='h-5 w-5 text-gray-700'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M6 18L18 6M6 6l12 12'
            />
          </svg>
        </button>
        <DialogHeader>
          <DialogTitle className='flex items-center justify-between text-lg font-semibold'>
            {isEdit ? 'Edit Journey Name' : modalProps?.title}
          </DialogTitle>
        </DialogHeader>

        {/* Modal Body */}
        {!isEdit ? (
          <>
            <p className='mb-6 mt-2 text-sm text-muted-foreground'>
              {modalProps?.description}
            </p>
            <div className='flex justify-end gap-3'>
              <Button
                variant='plain'
                className='rounded-[40px] px-4'
                onClick={onClose}
              >
                {isJourneyBuilder ? 'Back to editor' : 'Cancel'}
              </Button>
              <Button
                // variant={type !== 'inactive' ? 'plainBlue' : undefined}
                className={cn(
                  'rounded-[40px]',
                  // 'bg-[#FE6434]',
                  // type === 'inactive' &&
                  //   'bg-[#FE6434] text-white hover:bg-[#FE6434]'
                )}
              >
                {modalProps?.confirmText}
              </Button>
            </div>
          </>
        ) : (
          <>
            {/* Edit name form content */}
            <div className='mt-4'>
              <Input
                id='journeyName'
                type='text'
                label='Journey Name'
                name='journeyName'
                value={journeyName}
                onChange={setJourneyName}
                placeholder='Enter journey name'
                variant='plain'
              />
            </div>
            <div className='mt-6 flex justify-end gap-3'>
              <Button
                variant='plain'
                className='rounded-[40px] px-4'
                onClick={onClose}
              >
                {isJourneyBuilder ? 'Back to editor' : 'Cancel'}
              </Button>
              <Button variant='plainBlue' className='rounded-[40px]'>
                Update
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

export default JourneyModal
