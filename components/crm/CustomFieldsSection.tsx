import { useSubscription } from '@/context/subscription-context/SubscriptionContext'
import { Info } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { ProModal } from '../shared/ProModal'
import { useIsMobile } from '@/hooks/use-mobile'
import { useCRM } from '@/context/crm-context/CRMContext'

// interface CustomFieldsSectionProps {
//   onAddField: () => void
// }


// export function CustomFieldsSection({ onAddField }: CustomFieldsSectionProps) {
export function CustomFieldsSection() {
  const { crmDispatch } = useCRM()
  const { plan } = useSubscription()
  const isPro = plan && plan.toLowerCase().includes('pro')
  const [proModalOpen, setProModalOpen] = useState(false)
  const redirectURL =
    typeof window !== 'undefined' ? window.location.pathname : ''


  const handleAddField = () => {
    crmDispatch({ type: 'SET_IS_ADDING_CUSTOM_FIELD_MODAL', payload: true })
  }

  return (
    <div className='flex items-center justify-between'>
      <div className='flex items-center gap-2'>
        <h3 className='text-[18px] font-[700] text-[#1D2126]'>Custom Fields</h3>
        <Info className='h-5 w-5 text-gray-400' />
      </div>
      {!isPro && (
        <button
          className='mr-2 flex items-center gap-2 rounded-full border border-[#FE6434] bg-white px-4 py-2 transition-colors duration-150 hover:bg-[#FFF0EB]'
          onClick={() => setProModalOpen(true)}
        >
          <Image
            src='/images/proplan/upgrade.svg'
            alt='Upgrade'
            width={20}
            height={20}
          />
          <span className='text-sm font-semibold text-[#FE6434]'>Upgrade</span>
        </button>
      )}
      {isPro && (
      <div>
        <button
          type='button'
          // onClick={onAddField}
          onClick={handleAddField}
          className='flex items-center gap-2 text-[13px] font-medium text-[#5C6167]'
        >
          <span className='text-xl'>+</span> Add Field
        </button>
      </div>
      )}

      <ProModal
        open={proModalOpen}
        onOpenChange={setProModalOpen}
        redirectURL={redirectURL}
        title='Upgrade to Pro'
        imageSrc='/images/proplan/CustomProPlanModalImage.png'
      />
    </div>
  )
}
