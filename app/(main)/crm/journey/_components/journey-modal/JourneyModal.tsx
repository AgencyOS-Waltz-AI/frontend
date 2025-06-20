// index.tsx (Main JourneyModal component)
'use client'

import React, { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog'
import { ModalContentProps } from './types'
import { contentMap } from './constants'
import { ModalBody } from './ModalBody'
import { ModalActions } from './ModalActions'

const JourneyModal: React.FC<ModalContentProps> = ({
  type,
  onClose,
  source = 'journeyPage',
  journeyId,
  currentName
}) => {
  const [journeyName, setJourneyName] = useState(currentName || '')

  if (!type) return null

  const isEdit = type === 'editName'
  const modalProps = !isEdit ? contentMap[type] : null
  const isJourneyBuilder = source === 'journeyBuilder'

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent
        className='!rounded-[16px] sm:max-w-[560px]'
        hideCloseButton
      >
        <button
          onClick={onClose}
          aria-label='Close'
          className='absolute right-6 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#F6F6F6] transition'
          style={{ boxShadow: '0px 1px 2px 0px rgba(16, 24, 40, 0.05)' }}
        >
          <svg width='40' height='40' viewBox='0 0 32 32' fill='none'>
            <circle cx='16' cy='16' r='16' fill='none' />
            <path
              d='M20 12L12 20M12 12L20 20'
              stroke='#667085'
              strokeWidth='1'
              strokeLinecap='round'
            />
          </svg>
        </button>

        <DialogHeader>
          <DialogTitle className='flex items-center justify-between text-[20px] font-semibold'>
            {isEdit ? 'Edit Journey Name' : modalProps?.title}
          </DialogTitle>
        </DialogHeader>

        <ModalBody
          isEdit={isEdit}
          modalProps={modalProps}
          journeyName={journeyName}
          setJourneyName={setJourneyName}
          currentName={currentName}
        />

        <ModalActions
          isEdit={isEdit}
          isJourneyBuilder={isJourneyBuilder}
          type={type}
          modalProps={modalProps}
          onClose={onClose}
          journeyId={journeyId}
          journeyName={journeyName}
        />
      </DialogContent>
    </Dialog>
  )
}

export default JourneyModal
