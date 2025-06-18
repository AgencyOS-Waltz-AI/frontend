import Image from 'next/image'
import Button from '@/components/ui/Button'
import { PlusIcon, FileUp } from "lucide-react"
import { useRouter } from "next/navigation"
import { useCRM } from '@/context/crm-context/CRMContext'

interface NoDataCrmProps {
  onAddContact: () => void
}

export function NoDataCrm({ onAddContact }: NoDataCrmProps) {
  const router = useRouter();
  const { crmState } = useCRM();
  const isFilterLoading = crmState.isFilterLoading;

  const handleImportContacts = () => {
    router.push("./import-contacts")
  }

  if (isFilterLoading) {
    return (
      <div className='flex min-h-[500px] w-full items-center justify-center'>
      <div className='h-16 w-16 animate-spin rounded-full border-b-2 border-t-2 border-blue-500'></div>
    </div>
    )
  }

  return (
    <div className='mt-10 flex flex-col items-center justify-center'>
      <Image
        src='https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//Empty.svg'
        alt='No data available'
        width={192}
        height={192}
      />
      <h2 className='mt-6 text-2xl font-semibold text-[#5C6167]'> 
        There are no available data to show
      </h2>
      <p className='mt-2 text-[#9BA2AB]'>
        Add your first contact to start tracking and managing your connections.
      </p>
      <div className='mt-6 flex flex-col items-center gap-4'>
        <Button
          variant="orange"
          className="flex items-center justify-center gap-2 bg-[#FE6434] rounded-full w-[189px] h-[48px] text-white hover:bg-[#FE6434]/90"
          onClick={handleImportContacts}
        >
          <FileUp className="h-4 w-4" />Import Contacts
        </Button>
        <Button
          variant={'cta'}
          onClick={onAddContact}
          className='flex items-center justify-center gap-2 rounded-full bg-[#FFFFFF] w-[189px] h-[48px] text-[#5C6167] hover:bg-[#FFFFFF]/90'
        >
          <PlusIcon className='h-4 w-4' /> Add Contact
        </Button>
      </div>
    </div>
  )
}