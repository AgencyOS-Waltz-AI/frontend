'use client'

import React, { useState } from 'react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { Loader, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useCRM } from '@/context/crm-context/CRMContext'
// import { MainLoader } from '@/components/ui/loading_'
// import { useIsMobile } from '@/hooks/use-mobile'

interface IModalProps {
  title?: string,
  onClose: () => void
}

export default function ModalGetCampaignName({ title = "Campaign Name", onClose }: IModalProps) {
  const [value, setValue] = useState<string>('')
  const navigate = useRouter()
  const { crmDispatch } = useCRM()
  // const isMobile = useIsMobile()

  const [isSubmitting, setIsSubmitting] = useState(false)

  const startSubmitting = () => setIsSubmitting(true)

  const endSubmitting = () => setIsSubmitting(false)

  const handleSubmitAction = async () => {
    startSubmitting()
    crmDispatch({ type: 'SET_IS_TEMPLATE_NAME', payload: value })
    crmDispatch({ type: 'SET_BUILDER_LOADING', payload: true })
    const globalLoader = document.createElement('div')
    globalLoader.id = 'global-navigation-loader'
    globalLoader.className =
      'fixed inset-0 z-[9999] flex h-screen w-full items-center justify-center bg-white bg-opacity-80'
    globalLoader.innerHTML = `
      <div class="relative h-32 w-32">
        <div class="animate-bounce-left absolute h-16 w-16 rounded-full bg-orange-500"></div>
        <div class="animate-bounce-right glass-circle absolute h-16 w-16 rounded-full"></div>
      </div>
      <style>
        @keyframes bounceLeft {
          0% { transform: translateX(0px);}
          20% { transform: translateX(72px);}
          45% { transform: translateX(72px);}
          65% { transform: translateX(0px);}
          90% { transform: translateX(0px);}
          100% { transform: translateX(0px);}
        }
        @keyframes bounceRight {
          0% { transform: translateX(72px);}
          20% { transform: translateX(0px);}
          45% { transform: translateX(0px);}
          65% { transform: translateX(72px);}
          90% { transform: translateX(72px);}
          100% { transform: translateX(72px);}
        }
        .animate-bounce-left {
          animation: bounceLeft 2.5s ease-in-out infinite;
        }
        .animate-bounce-right {
          animation: bounceRight 2.5s ease-in-out infinite;
        }
        .glass-circle {
          background: rgba(255,255,255,0.2);
          backdrop-filter: blur(1px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255,255,255,0.3);
          box-shadow: 0 8px 32px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.4), inset 0 -1px 0 rgba(255,255,255,0.2);
        }
      </style>
    `
    document.body.appendChild(globalLoader)
    endSubmitting()
    navigate.push('/crm/builder')
    onClose()
  }

  return (
    <div className='fixed inset-0 z-[999] flex items-end justify-center bg-black bg-opacity-50 md:items-center'>
      <div className='max-h-[90vh] w-full overflow-y-auto rounded-t-2xl bg-white p-4 sm:p-6 md:max-w-[600px] md:rounded-2xl'>
        <div className='mb-6 flex w-full items-center justify-between'>
          <h3 className='text-xl font-semibold text-gray-900'>{title}</h3>
          <button
            className='rounded-full p-2 hover:bg-gray-100'
            onClick={onClose}
          >
            <X className='h-5 w-5 text-gray-500' />
          </button>
        </div>

        <div>
          <Input
            id={'create-tag-modal-input'}
            type={'text'}
            value={value}
            onChange={(value: string) => setValue(value)}
            placeholder='Type name here'
            name={'create-tag'}
            label='Name'
            className='rounded-lg border border-[#D3D6DA] bg-white text-sm text-[#9BA2AB] hover:border-[#FE6434] focus:outline-none focus:ring-2 focus:ring-[#FE6434]'
            labelClassName='text-sm text-[#1D2126]'
            disabled={isSubmitting}
          />

          <Button
            variant={'orange'}
            size={'cta'}
            className='float-end mt-6 bg-[#FE6434] text-white duration-100 ease-in-out hover:bg-[#FE6434]/90 hover:text-white'
            onClick={handleSubmitAction}
            disabled={isSubmitting || value.trim().length <= 0}
          >
            {isSubmitting ? <Loader className='animate-spin' /> : 'Create'}
          </Button>
        </div>
      </div>
    </div>
  )
}
