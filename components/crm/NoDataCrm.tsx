import Image from 'next/image'
import Button from '@/components/ui/Button'
import { PlusIcon, FileUp } from "lucide-react"
import { useRouter } from "next/navigation"

interface NoDataCrmProps {
  onAddContact: () => void
}

export function NoDataCrm({ onAddContact }: NoDataCrmProps) {
    const router = useRouter();
  const handleImportContacts = () => {
router.push("./import-contacts")
  }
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
        Add your first contact to start tracking and managing your connections.
      </p>
      <div className='mt-6 flex gap-4'>
          <Button
        variant="ghost"
        className="flex items-center justify-center gap-2 rounded-full border border-gray-300 w-[189px] h-[48px] text-gray-700 hover:bg-gray-50"
        onClick={handleImportContacts}
>
       <FileUp className="h-4 w-4"/>Import Contacts
        </Button>
      <Button
          onClick={onAddContact}
          className='flex items-center justify-center gap-2 rounded-full bg-primary-500 w-[189px] h-[48px] text-white hover:bg-blue-600'
        >
      
          <PlusIcon className='h-4 w-4'/> Add Contact
        </Button>
      </div>
    </div>
  )
}
