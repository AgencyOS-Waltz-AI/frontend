'use client'

import React, { useEffect } from 'react'
import Button from '@/components/ui/Button'
import { MetricCard } from './cards/campaign-card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger
} from '../ui/dropdown-menu'
import { ChevronDown, Plus } from 'lucide-react'
// import EmailCard from './cards/email-card'
import { useCRM } from '@/context/crm-context/CRMContext'
import ModalCreateEmailCampaign from './modals/ModalCreateEmailCampaign'
import { Lead } from '@/hooks/business-logic-hooks/useLeads'

type ContactProfileProps = {
  id: string
  leadData: Lead
}

export function ContactProfileDetailPage({
  id,
  leadData
}: ContactProfileProps) {
  const { crmState, crmDispatch } = useCRM()
  const onGetUserDetails = () => {
    console.log(id)
  }

  useEffect(() => {
    onGetUserDetails()
    return () => {}
  }, [])

  return (
    <div className='p-6'>
      <div className='flex items-center justify-between'>
        <div className='text-2xl font-semibold'>Contact Profile</div>
        <Button
          onClick={() => {
            localStorage.setItem(
              'selectedEmails',
              JSON.stringify([leadData?.userEmail])
            )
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
            localStorage.setItem('massEmail', 'false')
            crmDispatch({ type: 'SET_IS_COMPAIGN_CREATE_MODAL', payload: true })
          }}
          className='flex items-center gap-2 rounded-full bg-[#2E6CFF] px-4 text-white hover:bg-[#4169E1]/90'
        >
          Send Message
        </Button>
      </div>
      <hr className='border-0.5 my-4 border-gray-200' />
      <div className='grid grid-cols-2 gap-4'>
        <div className='mt-5 rounded-lg border border-gray-200'>
          <div className='border-b border-gray-200 px-5 py-3 text-base font-semibold'>
            General Information
          </div>
          <div className='px-5'>
            <div className='mt-4 flex items-center justify-between'>
              <div className='text-base font-semibold md:text-lg lg:text-xl'>
                {leadData?.userEmail || 'N/A'}
              </div>

              <Button className='flex max-w-min items-center justify-between gap-[8px] rounded-[40px] border border-solid border-neutral-100 bg-[#A4DE1B] px-4 py-1 text-xs font-semibold text-green-900 lg:text-sm'>
                Subscribed
              </Button>
            </div>
            <div className='mt-1'>
              <div className='flex items-center text-xs text-[#646363] lg:text-sm'>
                Originated from Admin Add on Mar 25, 2025 ET
              </div>
              <div className='flex items-center text-xs lg:text-sm'>
                <div className='text-[#646363]'>Opted In:</div>
                <div className=''>on Mar 4, 2025 ET</div>
              </div>
            </div>
            <div className='mt-5 text-base font-semibold'>
              Contact Information
            </div>
          </div>
          <div className='px-5 pb-2 pt-4 text-xs md:text-sm lg:text-sm'>
            <div className='flex items-center justify-between border-b border-gray-200 py-3'>
              <div className='text-[#A7A5A5]'>First Name</div>
              <div className='text-[#A7A5A5]'>
                {leadData?.firstName || 'N/A'}
              </div>
              <div>0/10</div>
            </div>
            <div className='flex items-center justify-between border-b border-gray-200 py-3'>
              <div className='text-[#A7A5A5]'>Last Name</div>
              <div className='text-[#A7A5A5]'>
                {leadData?.lastName || 'N/A'}
              </div>
              <div>0/10</div>
            </div>
            <div className='flex items-center justify-between border-b border-gray-200 py-3'>
              <div className='text-[#A7A5A5]'>Email</div>
              <div className='text-[#A7A5A5]'>
                {leadData?.userEmail || 'N/A'}
              </div>
              <div>1/1</div>
            </div>
            <div className='flex items-center justify-between py-3'>
              <div className='text-[#A7A5A5]'>Phone Number</div>
              <div className='text-[#A7A5A5]'>
                {leadData?.phoneNumber || 'N/A'}
              </div>
              <div>0/2</div>
            </div>
          </div>
        </div>
        <div className='mt-5 rounded-lg border border-gray-200'>
          <div className='border-b border-gray-200 px-5 py-3 text-base font-semibold'>
            Activity Log
          </div>
          <div className='py-4 text-xs text-[#A7A5A5] md:text-sm lg:text-base'>
            <div className='px-5'>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button className='flex h-[40px] min-w-[150px] items-center justify-between gap-[8px] rounded-lg border border-solid border-neutral-100 bg-[#EAF0FF] px-4 py-3 text-sm font-normal text-black'>
                    <span>This week</span>
                    <ChevronDown className='h-5 w-5 text-blue-500' />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className='w-[300px] p-4'>
                  <div className='space-y-2'>
                    <div>Date Range Picker Content</div>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <div className='mt-5 max-h-60 min-h-60 overflow-y-scroll px-5'>
              {/* {[1, 2, 3, 4, 5].map((item, index) => (
                <EmailCard key={index} name='' date={Date()} />
              ))} */}
                <div>No data available for this lead.</div>
              
            </div>
          </div>
        </div>
        <div className='rounded-lg border border-gray-200'>
          <div className='flex items-center justify-between border-b border-gray-200 px-5 py-3 text-base font-semibold'>
            <div>Tags</div>
            <div className='flex items-center space-x-2 text-sm text-blue-600'>
              <Plus size={18} />
              <div> Add new tag</div>
            </div>
          </div>
          <div className='px-5 py-4 text-xs text-[#A7A5A5] md:text-sm lg:text-base'>
            <div className='flex flex-wrap gap-x-2 gap-y-2'>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((item, index) => (
                <span
                  key={index}
                  className='rounded-xl bg-[#E0F4FF] px-2.5 py-1 text-xs font-semibold text-[#3762D0]'
                >
                  Tag {item}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
          <MetricCard
            title='Email Open Rate'
            value='0%'
            count=''
            countType=''
            percentage='0 %'
            isPositive={true}
            bgColor='bg-[#EAF0FF]'
            tooltipText='Percentage of emails opened - Shows how often this contact opens emails.'
          />

          <MetricCard
            title='Email Click Rate'
            value='0%'
            count=''
            countType=''
            bgColor='bg-[#EEF7E8]'
            tooltipText='Percentage of links clicked - Tracks how often this contact clicks links in emails.'
          />
        </div>
      </div>

      {crmState.isCompaignCreateModal && (
        <ModalCreateEmailCampaign
          onClose={() => {
            localStorage.setItem('massEmail', 'false')
            crmDispatch({
              type: 'SET_IS_COMPAIGN_CREATE_MODAL',
              payload: false
            })
          }}
        />
      )}
    </div>
  )
}
