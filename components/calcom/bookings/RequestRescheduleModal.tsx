import Button from '@/components/ui/Button'
import FormTextArea from '@/components/ui/Forms/FormTextArea'
import { useState } from 'react'
import { IRequestRescheduleModalProps } from '../types/booking'
import { useCal } from '../UnifiedCalProvider'

const RequestRescheduleModal = ({
  open,
  onClose,
  onSubmit
}: IRequestRescheduleModalProps) => {
  const { isModalLoading } = useCal()
  const [reason, setReason] = useState('')

  const handleSubmit = () => {
    onSubmit(reason)
  }

  if (!open) return null
  return (
    <div className='fixed inset-0 z-50 flex items-start justify-center bg-black/20 pt-12'>
      <div className='relative w-[480px] max-w-lg rounded-2xl bg-white p-6 shadow-xl'>
        <Button
          variant='clear'
          size='icon'
          onClick={onClose}
          className='absolute right-4 top-4 text-xl text-gray-400 hover:text-gray-600'
        >
          ×
        </Button>
        <div className='mb-1 text-lg font-semibold'>Request reschedule</div>
        <div className='mb-4 text-sm text-gray-500'>
          This will cancel the scheduled meeting, notify the scheduler and ask
          them to pick a new time.
        </div>
        <div className='mb-2 text-sm font-medium'>
          Reason for reschedule request{' '}
          <span className='text-gray-400'>(Optional)</span>
        </div>
        <FormTextArea
          id='reschedule-reason'
          className='w-full rounded-xl border-2 border-orange-400 px-3 py-2 text-base focus:border-orange-500 focus:ring-0'
          placeholder='Value'
          value={reason}
          onChange={e => setReason(e.target.value)}
          rows={4}
        />
        <div className='mt-6 flex items-center justify-end gap-4'>
          <Button
            type='button'
            variant='clear'
            className='font-medium'
            onClick={onClose}
            disabled={isModalLoading}
          >
            Cancel
          </Button>
          <Button
            type='button'
            className='rounded-full bg-orange-500 px-6 py-2 font-semibold text-white hover:bg-orange-500'
            onClick={handleSubmit}
            disabled={isModalLoading}
          >
            Request Reschedule
          </Button>
        </div>
      </div>
    </div>
  )
}

export default RequestRescheduleModal
