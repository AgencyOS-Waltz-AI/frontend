import Image from 'next/image'
interface ToolTipProps {
  onDuplicate: (e: React.MouseEvent) => void
  onDelete: (e: React.MouseEvent) => void
}
export const ToolTip = ({ onDuplicate, onDelete }: ToolTipProps) => {
  return (
    <div className='absolute left-[300px] top-10 z-[9999] w-40 rounded-md border bg-white p-2 shadow-lg'>
      <div
        className='flex cursor-pointer items-center gap-2 rounded p-2 hover:bg-gray-100'
        onClick={e => {
          e.stopPropagation()
          onDuplicate(e)
        }}
      >
        <Image 
          src="/images/duplicate.svg" 
          alt="Duplicate" 
          width={20} 
          height={20}
        />

        <span className='text-sm text-gray-700'>Duplicate</span>
      </div>
      <div
        className='flex cursor-pointer items-center gap-2 rounded p-2 hover:bg-gray-100'
        onClick={e => {
          e.stopPropagation()
          onDelete(e)
        }}
      >
        <Image 
          src="/images/delete.svg" 
          alt="Delete" 
          width={20} 
          height={20}
        />

        <span className='text-sm text-gray-700'>Delete</span>
      </div>
    </div>
  )
}
