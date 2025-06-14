interface FooterProps {
  onClose: () => void
  onSave: () => void
}

export const Footer = ({ onClose, onSave }: FooterProps) => (
  <div className='border-t bg-white p-4'>
    <div className='flex justify-end gap-3'>
      <button
        onClick={onClose}
        className='rounded-md px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100'
      >
        Cancel
      </button>
      <button
        onClick={onSave}
        className='rounded-md bg-blue-300 px-4 py-2 text-sm font-medium text-white'
      >
        Save
      </button>
    </div>
  </div>
)
