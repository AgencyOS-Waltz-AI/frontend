import React from 'react'

interface UnsavedChangesModalProps {
  open: boolean
  onConfirm: () => void
  onCancel: () => void
  unsavedSteps?: string[]
}

const UnsavedChangesModal: React.FC<UnsavedChangesModalProps> = ({
  open,
  onConfirm,
  onCancel,
  unsavedSteps
}) => {
  // console.log('unsaved steps: ', unsavedSteps)
  if (!open) return null
  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40'>
      <div className='relative w-full max-w-lg rounded-2xl bg-white p-8 shadow-xl'>
        {/* Close button */}
        <button
          className='absolute right-5 top-5 text-gray-400 hover:text-gray-600 focus:outline-none'
          onClick={onCancel}
          aria-label='Close'
        >
          <svg width='24' height='24' fill='none' viewBox='0 0 24 24'>
            <path
              d='M18 6L6 18M6 6l12 12'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
          </svg>
        </button>
        <h2 className='mb-3 text-2xl font-semibold text-gray-900'>
          Leave without saving?
        </h2>
        <p className='mb-4 text-gray-600'>
          Some steps have unsaved changes. If you leave now, the changes will be
          lost.
        </p>
        {unsavedSteps && unsavedSteps.length > 0 && (
          <div className='mb-6'>
            <p className='mb-2 text-gray-600'>
              Make sure you save the changes on the following steps:
            </p>
            <ul className='list-disc pl-6 text-gray-700'>
              {unsavedSteps.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ul>
          </div>
        )}
        <div className='mt-6 flex justify-end gap-4'>
          <button
            className='rounded-[28px] bg-gray-100 px-5 py-2 font-medium text-gray-700 hover:bg-gray-200'
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            className='rounded-[28px] bg-[#FE6434] px-5 py-2 font-medium text-white hover:bg-[#e55a2e]'
            onClick={onConfirm}
          >
            Leave
          </button>
        </div>
      </div>
    </div>
  )
}

export default UnsavedChangesModal
