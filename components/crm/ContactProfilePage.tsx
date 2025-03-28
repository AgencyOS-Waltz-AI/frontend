'use client'

import React, { useEffect, useState } from 'react'
import Button from '@/components/ui/Button'
import { MetricCard } from './cards/campaign-card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu.tsx'
import {
  ChevronDown
  // , Plus
} from 'lucide-react'
// import EmailCard from './cards/email-card'
import { useCRM } from '@/context/crm-context/CRMContext'
import ModalCreateEmailCampaign from './modals/ModalCreateEmailCampaign'
import { Lead } from '@/hooks/business-logic-hooks/useLeads'
import EmailCard from './cards/email-card'
import ModalGetCampaignName from './modals/ModalGetTemplateName'

type ContactProfileProps = {
  id: string
  leadData: Lead
}

export function ContactProfileDetailPage({ leadData }: ContactProfileProps) {
  const { crmState, crmDispatch } = useCRM()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [emailCompaigns, setEmailCompaigns] = useState<any>([])
  const [selectedTimeframe, setSelectedTimeframe] = useState('This week')
  const timeframes = ['This week', 'This month']

  // useEffect(() => {
  //   // eslint-disable-next-line @typescript-eslint/no-explicit-any
  //   const compaigns: any[] = []
  //   // eslint-disable-next-line @typescript-eslint/no-explicit-any
  //   leadData?.tagAndLeads?.forEach((tag: any) => {
  //     // eslint-disable-next-line @typescript-eslint/no-explicit-any
  //     tag?.forEach((emailCompaign: any) => {
  //       compaigns?.push(emailCompaign)
  //     })
  //   })

  //   setEmailCompaigns([...compaigns])
  // }, [leadData])

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const campaigns: any[] = []
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    leadData?.tagAndLeads?.forEach((tag: any) => {
      if (tag.emailCampaignTag && tag.emailCampaignTag.EmailCampaigns) {
        campaigns.push(...tag.emailCampaignTag.EmailCampaigns)
      }
    })
    setEmailCompaigns([...campaigns])
  }, [leadData])
  console.log(emailCompaigns, 'emailCompaigns')
  console.log(leadData, 'leadData')
  return (
    <div className='p-6'>
      <div className='flex items-center justify-between'>
        <div className='text-2xl font-semibold'>Contact Profile</div>
        <Button
          onClick={() => {
            if (leadData?.userEmail) {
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
            }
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
                Originated from Admin Add on Mar 25, 2025 ET
              </div>
              <div className='flex items-center text-xs lg:text-sm'>
                <div className='text-[#646363]'>Opted In:</div>
                <div className=''>on Mar 4, 2025 ET</div>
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
                <DropdownMenuTrigger>
                  <div className='flex h-[40px] min-w-[150px] items-center justify-between gap-[8px] rounded-lg border border-solid border-neutral-100 bg-[#EAF0FF] px-4 py-3 text-sm font-normal text-black outline-none'>
                    <span>{selectedTimeframe}</span>
                    <ChevronDown className='h-5 w-5 text-blue-500' />
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {timeframes.map((timeframe, index) => (
                    <DropdownMenuItem
                      key={index}
                      onClick={() => setSelectedTimeframe(timeframe)}
                    >
                      {timeframe}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <div className='mt-5 max-h-60 min-h-60 overflow-y-scroll px-5'>
              {emailCompaigns?.length > 0 ? (
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                emailCompaigns?.map((item: any, index: number) => (
                  <EmailCard
                    key={index}
                    email={item?.subject}
                    date={item?.scheduledAt}
                  />
                ))
              ) : (
                <div>No data available for this lead.</div>
              )}
            </div>
          </div>
        </div>
        <div className='rounded-lg border border-gray-200'>
          <div className='flex items-center justify-between border-b border-gray-200 px-5 py-3 text-base font-semibold'>
            <div>Tags</div>
            {/* <div className='flex items-center space-x-2 text-sm text-blue-600'>
              <Plus size={18} />
              <div> Add new tag</div>
            </div> */}
          </div>
          <div className='px-5 py-4 text-xs text-[#A7A5A5] md:text-sm lg:text-base'>
            <div className='flex flex-wrap gap-x-2 gap-y-2'>
              {// eslint-disable-next-line @typescript-eslint/no-explicit-any
              leadData?.tagAndLeads?.map((item: any, index: number) => (
                <span
                  key={index}
                  className='rounded-xl bg-[#E0F4FF] px-2.5 py-1 text-xs font-semibold text-[#3762D0]'
                >
                  {item?.emailCampaignTag?.name}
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
