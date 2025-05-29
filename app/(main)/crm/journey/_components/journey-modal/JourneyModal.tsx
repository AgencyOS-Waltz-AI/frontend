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
        hideCloseButton
        className='!rounded-[16px] sm:max-w-[500px]'
      >
        <DialogHeader>
          <DialogTitle className='flex items-center justify-between text-lg font-semibold'>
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
