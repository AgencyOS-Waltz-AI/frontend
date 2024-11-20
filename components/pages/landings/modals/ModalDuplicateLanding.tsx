'use client'

import * as React from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { CopyPlus, Loader } from 'lucide-react'

interface IModalProps {
  onClose: () => void
  handleSubmit: () => void | Promise<void>
}

const duplicateOptions: { label: string; checked: boolean }[] = [
  { label: 'Copy hosting settings', checked: false },
  {
    label: 'Everyone in the workspace will lose access to this site',
    checked: false
  },
  { label: 'The waltz.Ai domain will remain reserved', checked: false }
]

export default function ModalDuplicateLanding({
  onClose,
  handleSubmit = () => {}
}: IModalProps) {
  const [options, setOptions] = React.useState(duplicateOptions)

  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false)
  const startLoading = () => {
    setIsSubmitting(true)
  }
  const endLoading = () => {
    setIsSubmitting(false)
  }

  const handleSubmitAction = async () => {
    startLoading()
    await handleSubmit()
    onClose()
    endLoading()
  }

  const toggleOption = (index: number) => {
    setOptions(prevOptions =>
      prevOptions.map((option, i) =>
        i === index ? { ...option, checked: !option.checked } : option
      )
    )
  }

  return (
    <Modal
      TitleIcon={CopyPlus}
      title='Duplicate landing page'
      onClose={onClose}
    >
      <div>
        <p className='mb-3 w-full max-w-lg text-sm font-normal text-[#646363]'>
          Your landing page, styles, pages, and images will be copied to the
          landing page. You can edit the subdomain and the name of your new
          landing page after it has been created.
        </p>
        <p className='text-[15px] font-medium text-[#212121]'>
          Select the settings you want to copy:
        </p>
        {options.map((option, index) => (
          <label
            key={index}
            className='my-1 flex items-center text-sm font-normal text-[#646363]'
          >
            <input
              type='checkbox'
              checked={option.checked}
              onChange={() => toggleOption(index)}
              className='mr-2'
            />
            {option.label}
          </label>
        ))}
      </div>
      <div className='mt-4 flex items-center justify-end gap-3'>
        <Button
          disabled={isSubmitting}
          onClick={onClose}
          variant='cta'
          size='cta'
        >
          Cancel
        </Button>
        <Button
          disabled={isSubmitting}
          onClick={handleSubmitAction}
          className='bg-[#2E6CFF] text-white hover:bg-ui-blue'
          variant='cta'
          size='cta'
        >
          {isSubmitting ? <Loader className='animate-spin' /> : 'Duplicate'}
        </Button>
      </div>
    </Modal>
  )
}
