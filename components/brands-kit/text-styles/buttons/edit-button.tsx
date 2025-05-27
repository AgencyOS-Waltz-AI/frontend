import Button from '@/components/ui/Button'
import { Pencil } from 'lucide-react'

const EditButton = ({ onClick }: { onClick: () => void }) => (
  <Button
    variant='secondary'
    className='flex items-center space-x-2 rounded-full px-6'
    onClick={onClick}
  >
    <Pencil className='mr-1 h-4 w-4' />
    Edit
  </Button>
)

export default EditButton
