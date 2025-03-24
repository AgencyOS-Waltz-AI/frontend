import Button from '@/components/ui/Button'

interface ActionButtonsProps {
  onCancel: () => void
  onSubmit?: () => void
  submitText?: string
  cancelText?: string
  isSubmitDisabled?: boolean
}

export function ActionButtons({
  onCancel,

  submitText = 'Save',
  cancelText = 'Cancel',
  isSubmitDisabled = false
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
        disabled={isSubmitDisabled}
        className='rounded-[48px] bg-[#2E6CFF] px-4 py-2.5 text-[15px] font-medium text-white hover:bg-[#2E6CFF]/90'
      >
        {submitText}
      </Button>
    </div>
  )
}
