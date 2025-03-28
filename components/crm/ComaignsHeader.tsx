'use client'

import React from 'react'
import Button from '@/components/ui/Button'
import { Plus, Sparkles } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useCRM } from '@/context/crm-context/CRMContext'
import ModalCreateEmailCampaign from './modals/ModalCreateEmailCampaign'
import ModalGetCampaignName from './modals/ModalGetTemplateName'
import { clearSelectedEmails } from '@/utils/utils'

export function CampaignsHeader() {
  const navigate = useRouter()
  const { crmState, crmDispatch } = useCRM()

  const handleNavigateFromAI = () => {
    crmDispatch({ type: 'SET_IS_SHOWING_COPILOT_SIDEBAR', payload: true })
    console.log('crmState', crmState.isShowingCopilotSidebar)
    navigate.push('/crm/builder')
  }

  return (
    <div className='flex items-center justify-between border-b pb-4'>
      <h1
        className='text-[24px] font-semibold leading-[120%] tracking-[-0.02em]'
        style={{
          fontWeight: 600
        }}
      >
        Email Campaigns
      </h1>

      <div className='flex items-center gap-3 text-sm lg:text-base'>
        <Button
          onClick={handleNavigateFromAI}
          className='flex h-[40px] items-center gap-2 rounded-full bg-[linear-gradient(90deg,#2E6CFF,#5A41E1,#C140D1)] px-6 py-2 font-medium text-white shadow-md transition hover:opacity-90'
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
          className='flex h-[40px] items-center justify-center gap-[8px] rounded-[48px] bg-[#2E6CFF] px-4 py-3 text-white hover:bg-[#2E6CFF]/90'
        >
          <Plus className='h-4 w-4' />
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
