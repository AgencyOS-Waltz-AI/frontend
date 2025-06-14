'use client'

import React from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useCRM } from '@/context/crm-context/CRMContext'
import { TemplateBuildType } from '@/context/crm-context/types'
import { X } from 'lucide-react'
import { useIsMobile } from '@/hooks/use-mobile'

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
    localStorage.setItem('templateContent', '')
    crmDispatch({ type: 'SET_IS_SHOWING_COPILOT_SIDEBAR', payload: false })
    crmDispatch({
      type: 'SET_CAMPAIGN_TEMPLATE_TYPE',
      payload: TemplateBuildType.PRE_BUILT
    })
    router.push('/crm/email-campaigns/templates')
  }

  return (
    <div className='fixed inset-0 z-[999] flex items-end md:items-center justify-center bg-black bg-opacity-50'>
      <div className='w-full md:max-w-[600px] bg-white rounded-t-2xl md:rounded-2xl p-4 sm:p-6 max-h-[90vh] overflow-y-auto'>
        <div className='flex w-full items-center justify-between mb-6'>
          <h3 className='text-xl font-semibold text-gray-900'>Let&apos;s start to build your email campaign</h3>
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

        <div className='mt-10 flex w-full max-w-[600px] justify-center gap-3 flex-wrap md:flex-nowrap'>
          <button
            className='w-[200px] cursor-pointer rounded-2xl border border-[#D3D6DA] bg-white'
            onClick={() => {
              onClose()
              localStorage.setItem("templateContent", '');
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
            <div className=' rounded-b-2xl p-3 text-center'>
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
              localStorage.setItem("templateContent", '');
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
            <div className='flex h-[120px] overflow-hidden justify-center rounded-t-2xl bg-[#FFF0EB]'>
              <Image
                src='/images/AI-copilot-2-new.png'
                alt='Waltz AI'
                object-contain
                width={160}
                height={118}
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
