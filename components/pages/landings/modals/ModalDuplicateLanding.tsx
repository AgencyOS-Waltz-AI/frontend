'use client'

import * as React from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { CopyPlus, Loader } from 'lucide-react'
import CheckboxTooltip from '@/components/ui/checkboxTooltip'

interface IModalProps {
  onClose: () => void
  handleSubmit: () => void | Promise<void>
}

const duplicateOptions: {
  label: string
  checked: boolean
  tooltipContent: React.ReactNode
  tooltipPosition: 'lb' | 'rb' | 'lt' | 'rt'
}[] = [
  {
    label: 'Copy hosting settings',
    checked: false,
    tooltipContent: (
      <p>
        Maintains the current hosting settings and keeps the{' '}
        <a
          className='underline'
          href='https://waltz.ai'
          target='_blank'
          rel='noreferrer'
        >
          waltz.ai
        </a>{' '}
        domain linked to the original landing page. This means the domain cannot
        be used for another page.
      </p>
    ),
    tooltipPosition: 'rb'
  },
  {
    label: 'Everyone in the workspace will lose access to this site',
    checked: false,
    tooltipContent: (
      <p>
        Duplicating this page will remove all current workspace members,
        preventing them from viewing or editing the new version.
      </p>
    ),
    tooltipPosition: 'lt'
  },
  {
    label: 'The waltz.Ai domain will remain reserved',
    checked: false,
    tooltipContent: (
      <p>
        The{' '}
        <a
          className='underline'
          href='https://waltz.ai'
          target='_blank'
          rel='noreferrer'
        >
          waltz.ai
        </a>{' '}
        domain will stay reserved and maintain the same hosting setup as the
        original landing page, ensuring seamless functionality.
      </p>
    ),
    tooltipPosition: 'lt'
  }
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
          <div className='flex items-center gap-2' key={index}>
            <label className='my-1 flex items-center text-sm font-normal text-[#646363]'>
              <input
                type='checkbox'
                checked={option.checked}
                onChange={() => toggleOption(index)}
                className='mr-2'
              />
              {option.label}
            </label>
            <CheckboxTooltip
              position={option.tooltipPosition}
              content={option.tooltipContent}
            />
          </div>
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
