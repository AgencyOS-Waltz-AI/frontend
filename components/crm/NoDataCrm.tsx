import Image from 'next/image'
import Button from '@/components/ui/Button'

interface NoDataCrmProps {
  onAddContact: () => void
}

export function NoDataCrm({ onAddContact }: NoDataCrmProps) {
  return (
    <div className='mt-10 flex flex-col items-center justify-center'>
      <Image
        src='https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//Empty.svg'
        alt='No data available'
        width={192}
        height={192}
      />
      <h2 className='mt-6 text-2xl font-semibold'>
        There are no available data to show
      </h2>
      <p className='mt-2 text-gray-500'>
        Lorem ipsum dolor sit amet consectetur diam auctor sed pellentesque orci
        nisl leo.
      </p>
      <div className='mt-6 flex gap-4'>
        <Button className='flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-gray-700 hover:bg-gray-50'>
          <Image
            src='https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//document-upload.svg'
            alt='Import'
            width={20}
            height={20}
          />
          Import Contacts
        </Button>
        <Button
          onClick={onAddContact}
          className='flex items-center gap-2 rounded-full bg-[#2E6CFF] px-4 py-4 text-white hover:bg-blue-600'
        >
          <span>+</span> Add Contact
        </Button>
      </div>
    </div>
  )
}
