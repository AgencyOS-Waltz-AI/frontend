import Button from '@/components/ui/Button'
import { Loader } from 'lucide-react'

interface ActionButtonsProps {
  onCancel: () => void
  onSubmit?: () => void
  submitText?: string
  cancelText?: string
  isSubmitDisabled?: boolean
  addingContact: boolean
}

export function ActionButtons({
  onCancel,
  submitText = 'Save',
  cancelText = 'Cancel',
  isSubmitDisabled = false,
  addingContact
}: ActionButtonsProps) {
  return (
    <div className='flex justify-start gap-3 pt-4'>
      <Button
        type='button'
        onClick={onCancel}
        className='rounded-[48px] border border-gray-200 bg-white px-4 py-2.5 text-[15px] font-medium text-gray-700 hover:bg-gray-50'
      >
        {cancelText}
      </Button>
      <Button
        type='submit'
        variant='orange'
        disabled={isSubmitDisabled}
        className='rounded-[48px] bg-[#FE6434] px-4 py-2.5 text-[15px] font-medium text-white hover:bg-[#FE6434]/90'
      >
        {addingContact === true ? <Loader className='animate-spin' /> : submitText}
      </Button>
    </div>
  )
}
