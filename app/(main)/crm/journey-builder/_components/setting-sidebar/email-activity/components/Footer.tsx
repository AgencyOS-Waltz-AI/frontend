interface FooterProps {
  onClose: () => void
}

export const Footer = ({ onClose }: FooterProps) => (
  <div className='border-t bg-white p-4'>
    <div className='flex justify-end gap-3'>
      <button
        onClick={onClose}
        className='rounded-[48px] px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100'
      >
        Cancel
      </button>
      <button
        onClick={onClose}
        className='rounded-[48px] bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700'
      >
        Save
      </button>
    </div>
  </div>
)
