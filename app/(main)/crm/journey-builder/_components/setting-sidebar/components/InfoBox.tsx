import Image from 'next/image'

interface InfoBoxProps {
  message: string
}

export const InfoBox = ({ message }: InfoBoxProps) => (
  <div className='rounded-[8px] bg-[#E5F1FF] p-4'>
    <div className='flex'>
      <div className='flex-shrink-0'>
        <Image 
         src='/images/infosidebar.svg'
         alt='Info'
         width={25}
         height={25}
        />
      </div>
      <div className='ml-3'>
        <p className='text-sm text-blue-700'>{message}</p>
      </div>
    </div>
  </div>
)