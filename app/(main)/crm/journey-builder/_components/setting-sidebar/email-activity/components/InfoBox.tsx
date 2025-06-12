import { Info } from 'lucide-react'

interface InfoBoxProps {
  message: string
}

export const InfoBox = ({ message }: InfoBoxProps) => (
  <div className='rounded-md bg-blue-50 p-4'>
    <div className='flex'>
      <div className='flex-shrink-0'>
        <Info className='h-5 w-5 text-blue-400' />
      </div>
      <div className='ml-3'>
        <p className='text-sm text-blue-700'>{message}</p>
      </div>
    </div>
  </div>
)
