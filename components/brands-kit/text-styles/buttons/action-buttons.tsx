import Button from '@/components/ui/Button'
import { useTextStyles } from '../hooks/use-text-styles'
import { Loader2 } from 'lucide-react'

const ActionButtons = ({
  onCancel,
  onSave,
  loading,
}: {
  onCancel: () => void
  onSave: () => void
  loading: boolean
}) => {
  return (
    <div className='flex gap-2'>
      <Button
        variant='secondary'
        className='rounded-full px-3 py-1 text-xs font-medium'
        onClick={onCancel}
      >
        Cancel
      </Button>
      <Button
        variant='primary'
        className='rounded-full px-3 py-1 text-xs font-medium shadow'
        onClick={onSave}
        disabled={loading}
      >
        {loading ? <Loader2 className='h-4 w-4 animate-spin' /> : 'Save'}
      </Button>
    </div>
  )
}

export default ActionButtons
