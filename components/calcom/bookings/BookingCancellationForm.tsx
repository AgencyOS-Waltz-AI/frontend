import React, { useState } from 'react'
import Button from '@/components/ui/Button'
import FormTextArea from '@/components/ui/Forms/FormTextArea'
import { IBookingCancellationFormProps } from '../types/booking'
import Label from '@/components/ui/Label'

export default function BookingCancellationForm({
  onNevermind,
  onCancelEvent
}: IBookingCancellationFormProps) {
  const [cancellationReason, setCancellationReason] = useState('')

  const handleCancelClick = () => {
    onCancelEvent(cancellationReason)
  }

  return (
    <div className='flex flex-col gap-1.5 rounded-lg bg-white'>
      <h2 className='text-start text-sm font-medium text-gray-900'>
        Reason of cancellation
      </h2>

      <div className='mb-4 flex w-full flex-col items-start'>
        <Label
          htmlFor='cancellation-reason'
          text='Reason of cancellation'
          className='sr-only'
        />
        <FormTextArea
          wrapperClassName='w-full'
          id='cancellation-reason'
          className='w-full rounded border bg-white px-3 py-2 text-base focus:border-blue-500 focus:ring-blue-500'
          placeholder='Why are you cancelling?'
          value={cancellationReason}
          onChange={e => setCancellationReason(e.target.value)}
          rows={4}
        />
        <p className='text-xs font-normal text-gray-500'>
          Cancellation reason will be shared with guests
        </p>
      </div>

      <div className='flex justify-end space-x-4'>
        <Button
          onClick={onNevermind}
          className='rounded-28 border border-gray-300 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
        >
          Nevermind
        </Button>
        <Button
          onClick={handleCancelClick}
          variant='default'
          className='rounded-28 px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50'
          disabled={!cancellationReason.trim()}
        >
          Cancel Event
        </Button>
      </div>
    </div>
  )
}
