import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { TriangleAlert, UserPlus, X } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { IAddGuestsModalProps } from '../types/booking'
import { useCal } from '../UnifiedCalProvider'
import { EMAIL_REGEX } from './constant'

const AddGuestsModal = ({
  open,
  onClose,
  onSubmit,
  currentEmails = []
}: IAddGuestsModalProps) => {
  const { isModalLoading } = useCal()
  const initialEmails = currentEmails.length ? currentEmails : ['']
  const [emails, setEmails] = useState<string[]>(initialEmails)
  const [showError, setShowError] = useState<boolean>(false)
  const [wasOpen, setWasOpen] = useState<boolean>(open)

  // Memoize validation
  const hasValidationError = useMemo(() => {
    const trimmed = emails.map(e => e.trim())
    const hasEmpty = trimmed.some(e => !e)
    const hasInvalid = trimmed.some(e => e && !EMAIL_REGEX.test(e))
    const unique = new Set(trimmed.filter(Boolean))
    const hasDuplicates = unique.size !== trimmed.filter(Boolean).length
    return hasEmpty || hasInvalid || hasDuplicates
  }, [emails])

  const handleEmailChange = useCallback(
    (index: number, value: string) => {
      setEmails(prev => prev.map((email, i) => (i === index ? value : email)))
    },
    [setEmails]
  )

  const handleAddField = useCallback(() => {
    setEmails(prev => [...prev, ''])
  }, [setEmails])

  const handleRemoveField = useCallback(
    (index: number) => {
      setEmails(prev => prev.filter((_, i) => i !== index))
    },
    [setEmails]
  )

  const handleSubmit = async () => {
    if (hasValidationError) {
      setShowError(true)
      return
    }
    try {
      const filtered = emails.map(e => e.trim()).filter(Boolean)
      await onSubmit(filtered)
    } catch (error) {
      console.error('Error adding guests:', error)
    }
  }

  useEffect(() => {
    if (wasOpen && !open) {
      setEmails(initialEmails)
      setShowError(false)
      setWasOpen(false)
    }
    if (!wasOpen && open) {
      setWasOpen(true)
    }
  }, [open, wasOpen, initialEmails])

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
          <X className='h-4 w-4' />
        </Button>
        <div className='mb-1 text-lg font-semibold'>Add guests</div>
        <div className='mb-1 mt-4 text-sm font-medium text-[#3C3E44]'>
          Add Emails
        </div>
        <div className='mb-4 flex flex-col gap-2'>
          {emails.map((email, idx) => (
            <div key={idx} className='flex items-center gap-2'>
              <div className='flex-1'>
                <Input
                  name={`email-${idx}`}
                  id={`email-${idx}`}
                  type='email'
                  value={email}
                  onChange={value => handleEmailChange(idx, value)}
                  className='w-full rounded border px-3 py-2 text-base'
                  placeholder='Enter email address'
                />
              </div>
              {emails.length > 1 && (
                <Button
                  variant='clear'
                  size='icon'
                  onClick={() => handleRemoveField(idx)}
                  className='text-gray-400 hover:text-gray-600'
                  type='button'
                >
                  <X className='h-4 w-4' />
                </Button>
              )}
            </div>
          ))}
        </div>
        <Button
          type='button'
          variant='clear'
          className='mb-2 flex h-8 cursor-pointer items-center gap-2 text-sm text-gray-600 hover:text-black'
          onClick={handleAddField}
        >
          <UserPlus className='h-4 w-4' /> Add another
        </Button>
        {showError && (
          <div className='mb-2 flex items-center gap-2 text-sm font-medium text-red-500'>
            <TriangleAlert className='h-5 w-5' /> Emails must be unique and
            valid
          </div>
        )}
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
            Add
          </Button>
        </div>
      </div>
    </div>
  )
}

export default AddGuestsModal
