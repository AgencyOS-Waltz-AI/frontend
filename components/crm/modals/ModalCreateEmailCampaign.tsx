'use client'

import React from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useCRM } from '@/context/crm-context/CRMContext'
import { TemplateBuildType } from '@/context/crm-context/types'
import { X } from 'lucide-react'
import { useIsMobile } from '@/hooks/use-mobile'
import BackDrop from '@/components/ui/BackDrop'

interface ModalCreateEmailCampaignProps {
  onClose: () => void
}

const ModalCreateEmailCampaign: React.FC<ModalCreateEmailCampaignProps> = ({
  onClose
}) => {
  const router = useRouter()
  const { crmDispatch } = useCRM()
  const isMobile = useIsMobile()

  const handleNavigate = () => {
    onClose()
    crmDispatch({ type: 'SET_IS_SHOWING_COPILOT_SIDEBAR', payload: false })
    crmDispatch({
      type: 'SET_CAMPAIGN_TEMPLATE_TYPE',
      payload: TemplateBuildType.PRE_BUILT
    })
    router.push('/crm/email-campaigns/templates')
  }

  if (isMobile) {
    return (
      <BackDrop
        description='Email template builder is not supported on mobile devices. Please use a desktop or tablet device.'
        buttonText='Go To CRM'
        linkRoute='/crm/email-campaigns'
        onButtonClick={onClose}
      />
    )
  }

  return (
    <div className='fixed inset-0 z-[990] flex items-end justify-center bg-black bg-opacity-50 md:items-center'>
      <div className='max-h-[90vh] w-full overflow-y-auto rounded-t-2xl bg-white p-4 sm:p-6 md:max-w-[600px] md:rounded-2xl'>
        <div className='mb-6 flex w-full items-center justify-between'>
          <h3 className='text-xl font-semibold text-gray-900'>
            Let&apos;s start to build your email campaign
          </h3>
          <button
            className='rounded-full p-2 hover:bg-gray-100'
            onClick={onClose}
          >
            <X className='h-5 w-5 text-gray-500' />
          </button>
        </div>

        <div className='w-full max-w-[600px]'>
          <p className='mb-1 flex w-full justify-center text-left text-sm font-normal text-[#5C6167]'>
            Select a pre-designed template for a fast, professional look, or let
            AI craft a custom email tailored to your specific needs.
          </p>
        </div>

        <div className='mt-10 flex w-full max-w-[600px] flex-wrap justify-center gap-3 md:flex-nowrap'>
          <button
            className='w-[200px] cursor-pointer rounded-2xl border border-[#D3D6DA] bg-white'
            onClick={() => {
              onClose()
              crmDispatch({
                type: 'SET_IS_SHOWING_COPILOT_SIDEBAR',
                payload: false
              })
              crmDispatch({
                type: 'SET_IS_SHOWING_TEMPLATE_NAME_MODAL',
                payload: true
              })
              crmDispatch({
                type: 'SET_CAMPAIGN_TEMPLATE_TYPE',
                payload: TemplateBuildType.SCRATCH
              })
            }}
          >
            <div className='flex h-[120px] justify-center rounded-t-2xl bg-[#FFF0EB]'>
              <Image
                src='/images/FromStratch-new.png'
                alt='Waltz AI'
                width={160}
                height={118}
              />
            </div>
            <div className='rounded-b-2xl p-3 text-center'>
              <h4 className='font-semibold text-black'>From Scratch</h4>
            </div>
          </button>
          <button
            className='w-[200px] cursor-pointer rounded-2xl border border-[#D3D6DA] bg-white'
            onClick={handleNavigate}
          >
            <div className='flex h-[120px] justify-center rounded-t-2xl bg-[#FFF0EB] pt-5'>
              <Image
                src='/images/email-template-new.png'
                alt='Waltz AI'
                width={160}
                height={118}
              />
            </div>
            <div className='rounded-b-2xl p-3 text-center'>
              <h4 className='font-semibold text-black'>With Template</h4>
            </div>
          </button>
          <button
            className='w-[200px] cursor-pointer rounded-2xl border border-[#D3D6DA] bg-white'
            onClick={() => {
              onClose()
              crmDispatch({
                type: 'SET_IS_SHOWING_COPILOT_SIDEBAR',
                payload: false
              })
              crmDispatch({
                type: 'SET_IS_SHOWING_TEMPLATE_NAME_MODAL',
                payload: true
              })
              crmDispatch({
                type: 'SET_CAMPAIGN_TEMPLATE_TYPE',
                payload: TemplateBuildType.AI_COPILOT
              })
            }}
          >
            <div className='flex h-[120px] justify-center overflow-hidden rounded-t-2xl bg-[#FFF0EB]'>
              <Image
                src='/images/AI-copilot-2-new2.png'
                alt='Waltz AI'
                width={180}
                height={118}
                 className='object-fit'
              />
            </div>
            <div className='rounded-b-2xl p-3 text-center'>
              <h4 className='font-semibold text-black'>With AI Co-Pilot</h4>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}

export default ModalCreateEmailCampaign
