interface DeleteModalProps {
    journeyName: string
    onClose: () => void
    onDelete: () => void
    isDeleting: boolean
  }
  
  const DeleteModal = ({ journeyName, onClose, onDelete, isDeleting }: DeleteModalProps) => (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50'>
      <div className='w-[500px] rounded-lg bg-white p-6'>
        <div className='flex justify-between'>
          <h2 className='text-xl font-semibold'>Delete journey?</h2>
          <button
            onClick={onClose}
            className='text-gray-500 hover:text-gray-700'
          >
            ✕
          </button>
        </div>
        <p className='my-4 text-gray-600'>
          &ldquo;{journeyName}&rdquo; will be permanently deleted and cannot
          be restored. All contacts in this automation will exit it.
        </p>
        <div className='flex justify-end gap-4'>
          <button
            onClick={onClose}
            className='rounded-full px-6 py-2 text-gray-600 hover:bg-gray-100'
          >
            Cancel
          </button>
          <button
            onClick={onDelete}
            disabled={isDeleting}
            className='rounded-full bg-red-600 px-6 py-2 text-white hover:bg-red-700 disabled:opacity-50'
          >
            {isDeleting ? 'Deleting...' : 'Delete journey'}
          </button>
        </div>
      </div>
    </div>
  )
  
  export default DeleteModal