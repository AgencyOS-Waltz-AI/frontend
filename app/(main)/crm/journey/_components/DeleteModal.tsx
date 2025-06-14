import Button from '@/components/ui/Button'

interface DeleteModalProps {
    journeyName: string
    onClose: () => void
    onDelete: () => void
    isDeleting: boolean
  }
  
  const DeleteModal = ({ journeyName, onClose, onDelete, isDeleting }: DeleteModalProps) => (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50'>
      <div className='w-full max-w-[560px] rounded-2xl bg-white p-8 shadow-lg'>
        <div className='flex justify-between mb-4'>
          <h2 className='text-xl font-semibold'>Delete Journey?</h2>
      
        </div>
        <p className='mb-6 text-gray-600'>
          &ldquo;{journeyName}&rdquo; will be permanently deleted and cannot
          be restored. All contacts in this automation will exit it.
        </p>
        <div className='flex justify-end gap-3'>
          <Button
            variant='ghost'
            className='rounded-[48px] px-6 py-2'
            onClick={onClose}
            disabled={isDeleting}
          >
            Cancel
          </Button>
          <Button
            variant='danger'
            onClick={onDelete}
            disabled={isDeleting}
            className='rounded-full bg-[#EB0004] px-6 py-2 text-white hover:bg-[#EB0004] disabled:opacity-50'
          >
            {isDeleting ? 'Deleting...' : 'Delete Journey'}
          </Button>
        </div>
      </div>
    </div>
  )
  
  export default DeleteModal