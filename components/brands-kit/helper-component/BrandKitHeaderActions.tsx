import Button from '@/components/ui/Button'
import { Share2Icon, Plus } from 'lucide-react'

interface BrandKitHeaderActionsProps {
  onShareConfirm?: () => void
  onDeleteConfirm?: () => void
  onCreate?: () => void
  openShare: () => void
  openDelete: () => void
}

export default function BrandKitHeaderActions({
  onShareConfirm,
  onDeleteConfirm,
  onCreate,
  openShare,
  openDelete
}: BrandKitHeaderActionsProps) {
  return (
    <div className='flex items-center gap-3'>
      {onShareConfirm && (
        <Button onClick={openShare} className='flex items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100'>
          <Share2Icon size={15} />Share
        </Button>
      )}
      {onDeleteConfirm && (
        <Button onClick={openDelete} className='w-84 rounded-full bg-[#EB0004] px-4 py-2 text-sm font-medium text-white hover:bg-red-700'>
          Delete
        </Button>
      )}
      {onCreate && (
        <Button variant='cta' size='cta' className='flex items-center gap-2 whitespace-nowrap rounded-full bg-[#2E6CFF] px-6 py-3 text-white text-sm sm:text-base transition duration-100 ease-in-out hover:bg-ui-blue hover:text-white' onClick={onCreate}>
          <Plus className='h-4 w-4 sm:h-5 sm:w-5' />
          Create New Brand Kit
        </Button>
      )}
    </div>
  )
}
