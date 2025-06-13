'use client'

import React from 'react'
import Button from '@/components/ui/Button'
import { Plus, Sparkles } from 'lucide-react'
import { useCRM } from '@/context/crm-context/CRMContext'
import ModalCreateEmailCampaign from './modals/ModalCreateEmailCampaign'
import ModalGetCampaignName from './modals/ModalGetTemplateName'
import { clearSelectedEmails } from '@/utils/utils'
import Title from '@/components/ui/Title'

export function CampaignsHeader() {

  const { crmState, crmDispatch } = useCRM()

  const handleNavigateFromAI = () => {
    crmDispatch({ type: 'SET_IS_SHOWING_COPILOT_SIDEBAR', payload: true })
    crmDispatch({
      type: 'SET_IS_SHOWING_TEMPLATE_NAME_MODAL',
      payload: true
    })
  }

  return (
    <div className='flex flex-col md:flex-row md:items-center md:justify-between border-b border-gray-200 pb-5 gap-4'>
      <div className='flex flex-col items-start'>
        <Title tag='h2' text='Email Campaigns' className='text-2xl leading-[56px]' />
        <p className='text-sm text-[#5C6167]'>Easily tag and organize your contacts for better targeting and smarter campaigns.</p>
      </div>
      <div className='flex items-center gap-3 text-sm lg:text-base mt-2 md:mt-0'>
        <Button
          onClick={handleNavigateFromAI}
          className='flex h-[40px] items-center gap-2 rounded-full bg-[linear-gradient(90deg,#2E6CFF,#5A41E1,#C140D1)] px-6 py-2 font-medium text-white shadow-md transition hover:opacity-90 whitespace-nowrap'
        >
          <Sparkles className='h-4 w-4' />
          Ask Walter
        </Button>

        <Button
          onClick={() => {
            clearSelectedEmails()
            localStorage.setItem('massEmail', 'false')
            crmDispatch({
              type: 'SET_CAMPAIGN_INCLUDED_TAGS',
              payload: {
                campaignIncludedTags: []
              }
            })
            crmDispatch({
              type: 'SET_CAMPAIGN_EXCLUDED_TAGS',
              payload: {
                campaignExcludedTags: []
              }
            })
            crmDispatch({ type: 'SET_IS_COMPAIGN_CREATE_MODAL', payload: true })
          }}
          className='flex h-[40px] items-center justify-center gap-[8px] rounded-[48px] bg-[#FE6434] px-4 py-3 text-white hover:bg-[#FE6434]/90 whitespace-nowrap'
        >
          Create Campaign
        </Button>
      </div>
      {crmState.isCompaignCreateModal && (
        <ModalCreateEmailCampaign
          onClose={() =>
            crmDispatch({
              type: 'SET_IS_COMPAIGN_CREATE_MODAL',
              payload: false
            })
          }
        />
      )}
      {crmState.isShowingTemplateNameModal && (
        <ModalGetCampaignName
          onClose={() =>
            crmDispatch({
              type: 'SET_IS_SHOWING_TEMPLATE_NAME_MODAL',
              payload: false
            })
          }
        />
      )}
    </div>
  )
}
