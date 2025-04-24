'use client'

import React from 'react'
import Modal from '@/components/shared/Modal'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useCRM } from '@/context/crm-context/CRMContext'
import { TemplateBuildType } from '@/context/crm-context/types'

interface ModalCreateEmailCampaignProps {
  onClose: () => void
}

const ModalCreateEmailCampaign: React.FC<ModalCreateEmailCampaignProps> = ({
  onClose
}) => {
  const router = useRouter()
  const { crmDispatch } = useCRM()

  const handleNavigate = () => {
    onClose()
    localStorage.setItem('templateContent','')
    crmDispatch({ type: 'SET_IS_SHOWING_COPILOT_SIDEBAR', payload: false })
    crmDispatch({
      type: 'SET_CAMPAIGN_TEMPLATE_TYPE',
      payload: TemplateBuildType.PRE_BUILT
    })
    router.push('/crm/email-campaigns/templates')
  }

  return (
    <Modal title='' onClose={onClose}>
      <div className='w-full max-w-[600px]'>
        <h2 className='mb-4 text-center text-2xl font-semibold'>
          Let’s start to build your email campaign
        </h2>
        <p className='mb-3 flex w-full justify-center text-center text-sm font-normal text-[#646363]'>
          Select a pre-designed template for a fast, professional look, or let
          AI craft a custom email tailored to your specific needs.
        </p>
      </div>
      <div className='mt-10 flex w-full max-w-[600px] justify-center gap-3'>
        <button
          className='w-[200px] cursor-pointer rounded-2xl'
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
          <div className='flex h-[120px] justify-center rounded-t-2xl bg-[#EAF0FF]'>
            <Image
              src='/images/FromStratch.png'
              alt='Waltz AI'
              width={160}
              height={120}
            />
          </div>
          <div className='border-1 rounded-b-2xl border p-3 text-center'>
            <h4 className='font-semibold text-black'>From Scratch</h4>
          </div>
        </button>
        <button
          className='w-[200px] cursor-pointer rounded-2xl'
          onClick={handleNavigate}
        >
          <div className='flex h-[120px] justify-center rounded-t-2xl bg-[#EAF0FF] pt-5'>
            <Image
              src='/images/email-template.png'
              alt='Waltz AI'
              width={143}
              height={364}
            />
          </div>
          <div className='border-1 rounded-b-2xl border p-3 text-center'>
            <h4 className='font-semibold text-black'>With Template</h4>
          </div>
        </button>
        <button
          className='w-[200px] cursor-pointer rounded-2xl'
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
          <div className='flex h-[120px] justify-center rounded-t-2xl bg-[#EAF0FF]'>
            {/* <Image src='/images/AI-Copilot.png' alt='Waltz AI' width={160} height={40} /> */}
            <img
              src='/images/AI-copilot-2.svg'
              className='object-contain'
              alt='Waltz AI'
            />
          </div>
          <div className='border-1 rounded-b-2xl border p-3 text-center'>
            <h4 className='font-semibold text-black'>With AI Co-Pilot</h4>
          </div>
        </button>
      </div>
    </Modal>
  )
}

export default ModalCreateEmailCampaign
