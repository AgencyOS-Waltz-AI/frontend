/* eslint-disable @typescript-eslint/no-explicit-any */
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
import { ChevronDown, Pencil } from 'lucide-react'
// import EmailCard from './cards/email-card'
import { useCRM } from '@/context/crm-context/CRMContext'
import ModalCreateEmailCampaign from './modals/ModalCreateEmailCampaign'
import { Lead } from '@/hooks/business-logic-hooks/useLeads'
import EmailCard from './cards/email-card'
import ModalGetCampaignName from './modals/ModalGetTemplateName'
import DynamicFormPaginator from './DynamicFormPaginator'
import { useRouter } from 'next/navigation'

type ContactProfileProps = {
  id: string
  leadData: Lead
}

export function ContactProfileDetailPage({ leadData }: ContactProfileProps) {
  const { crmState, crmDispatch } = useCRM()
  const router = useRouter()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [emailCompaigns, setEmailCompaigns] = useState<any>([])
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [allActivities, setAllActivities] = useState<any>([])
  const [selectedTimeframe, setSelectedTimeframe] = useState('This week')
  const timeframes = ['This week', 'This month']

  // Function to filter activities based on timeframe
  const filterActivitiesByTimeframe = (
    activities: any[],
    timeframe: string
  ) => {
    const now = new Date()
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()))
    startOfWeek.setHours(0, 0, 0, 0)

    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
    startOfMonth.setHours(0, 0, 0, 0)

    const filtered = activities.filter((activity: any) => {
      const activityDate = new Date(activity.createdAt)

      if (timeframe === 'This week') {
        return activityDate >= startOfWeek
      } else if (timeframe === 'This month') {
        return activityDate >= startOfMonth
      }

      return true // Show all if no specific timeframe
    })

    // console.log(`Filtering activities for ${timeframe}:`, {
    //   total: activities.length,
    //   filtered: filtered.length,
    //   startOfWeek: startOfWeek.toISOString(),
    //   startOfMonth: startOfMonth.toISOString()
    // })

    return filtered
  }

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const activities: any[] = []

    // Add lead creation activity
    // if (leadData?.createdAt) {
    //   activities.push({
    //     type: 'lead_created',
    //     subject: 'Lead Created',
    //     description: `Lead was created via ${leadData.formName || 'form submission'}`,
    //     createdAt: leadData.createdAt
    //   })
    // }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    // leadData?.tagAndLeads?.forEach((tag: any) => {
    //   // Add tag assignment activity
    //   if (tag.emailCampaignTag) {
    //     activities.push({
    //       type: 'tag_assigned',
    //       subject: `Tag "${tag.emailCampaignTag.name}" Assigned`,
    //       description: `Contact was tagged with "${tag.emailCampaignTag.name}"`,
    //       createdAt: tag.createdAt || tag.emailCampaignTag.createdAt
    //     })
    //   }
    // })

    // Add detailed email delivery events only
    if (
      leadData?.email_activity_timeline &&
      leadData.email_activity_timeline.length > 0
    ) {
      leadData.email_activity_timeline.forEach((emailEvent: any) => {
        // Track delivered emails
        if (emailEvent.event_type === 'delivered') {
          activities.push({
            type: 'email_delivered',
            subject: emailEvent.subject,
            description: `Email "${emailEvent.subject || 'Unknown Subject'}" was delivered`,
            createdAt: emailEvent.timestamp,
            campaignName: emailEvent.campaign_name,
            emailSubject: emailEvent.subject
          })
        }

        // Track opened emails
        if (emailEvent.event_type === 'open') {
          activities.push({
            type: 'email_open',
            subject: emailEvent.subject,
            description: `Email "${emailEvent.subject || 'Unknown Subject'}" was delivered`,
            createdAt: emailEvent.timestamp,
            campaignName: emailEvent.campaign_name,
            emailSubject: emailEvent.subject
          })
        }

        // Track bounced emails
        if (emailEvent.event_type === 'bounce') {
          activities.push({
            type: 'email_bounce',
            subject: emailEvent.subject,
            description: `Email "${emailEvent.subject || 'Unknown Subject'}" was delivered`,
            createdAt: emailEvent.timestamp,
            campaignName: emailEvent.campaign_name,
            emailSubject: emailEvent.subject
          })
        }
      })
    }

    // Sort activities by date (most recent first)
    activities.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )

    setAllActivities(activities)
  }, [leadData])

  // Filter activities when timeframe changes
  useEffect(() => {
    const filteredActivities = filterActivitiesByTimeframe(
      allActivities,
      selectedTimeframe
    )
    setEmailCompaigns(filteredActivities)
  }, [allActivities, selectedTimeframe])

  const handleEditContact = () => {
    router.push(`/crm/leads/${leadData.leadsId}/edit`)
  }

  return (
    <div className='p-6'>
      <div className='mb-6 flex items-center gap-2'>
        <div className='cursor-pointer text-sm text-[#5C6167]'>CRM</div>
        <span className='text-gray-500'>|</span>
        <span className='text-sm text-[#0073FF]'>Contact Profile</span>
      </div>
      <div className='flex items-center justify-between'>
        <div className='text-2xl font-semibold text-[#1D2126]'>
          Contact Profile
        </div>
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
          className='flex items-center gap-2 rounded-full bg-[#FE6434] px-4 text-white hover:bg-[#FE6434]/90'
        >
          Create Campaign
        </Button>
      </div>
      <hr className='border-0.5 my-4 border-[#E3E5E8]' />
      <div className='grid gap-4 lg:grid-cols-2'>
        <div className='mt-5 rounded-lg border border-[#E3E5E8]'>
          <div className='flex items-center justify-between border-b border-[#E3E5E8] px-5 py-3 font-semibold text-[#1D2126]'>
            <div>General Information</div>
            <Button
              onClick={handleEditContact}
              className='flex items-center gap-2 bg-transparent p-0 text-[#FE6434] hover:bg-transparent hover:text-[#FE6434]/90'
            >
              <Pencil size={16} />
              Edit
            </Button>
          </div>
          <div className='px-5'>
            <div className='mt-4 flex items-center justify-between'>
              <div className='text-base font-semibold md:text-lg lg:text-xl'>
                {leadData?.userEmail || 'N/A'}
              </div>
            </div>
            <div className='mt-5 text-base font-semibold text-[#1D2126]'>
              Contact Information
            </div>
          </div>
          <DynamicFormPaginator tagAndLeads={leadData.tagAndLeads} />
        </div>
        <div className='mt-5 rounded-lg border border-[#E3E5E8]'>
          <div className='flex items-center justify-between border-b border-[#E3E5E8]'>
            <div className='px-5 py-3 text-base font-semibold text-[#1D2126]'>
              Activity Log
            </div>
            <div className='px-5'>
              <DropdownMenu>
                <DropdownMenuTrigger>
                  <div className='flex h-[40px] min-w-[150px] items-center justify-between gap-[8px] rounded-lg border border-solid border-[#E3E5E8] px-4 py-3 text-sm font-normal text-black outline-none'>
                    <span>{selectedTimeframe}</span>
                    <ChevronDown className='h-5 w-5 text-[#1D2126]' />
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
          </div>
          {/* <div className='py-4 text-xs text-[#A7A5A5] md:text-sm lg:text-base'> */}
          <div className='mt-1 max-h-60 min-h-60 overflow-y-scroll px-4 py-4 text-center text-xs text-[#A7A5A5] md:text-sm lg:text-base'>
            {emailCompaigns?.length > 0 ? (
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              emailCompaigns?.map((item: any, index: number) => (
                <EmailCard
                  key={index}
                  type={item?.type}
                  email={item?.subject || item?.description}
                  date={item?.createdAt}
                />
              ))
            ) : (
              <div>No data available for this lead.</div>
            )}
          </div>
          {/* </div> */}
        </div>
        <div className='rounded-lg border border-[#E3E5E8]'>
          <div className='flex items-center justify-between border-b border-[#E3E5E8] px-5 py-3 font-semibold text-[#1D2126]'>
            <div>Tags</div>
            {/* <div className='flex items-center space-x-2 text-sm text-blue-600'>
              <Plus size={18} />
              <div> Add new tag</div>
            </div> */}
          </div>
          <div className='px-5 py-4 text-xs text-[#A7A5A5] md:text-sm lg:text-base'>
            <div className='flex flex-wrap gap-x-2 gap-y-2'>
              {(() => {
                const tagsWithName = leadData?.tagAndLeads?.filter(
                  /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
                  (item: any) => item?.emailCampaignTag?.name
                )
                if (tagsWithName && tagsWithName.length > 0) {
                  /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
                  return tagsWithName.map((item: any, index: number) => (
                    <span
                      key={index}
                      className='rounded-lg border border-[#66ABFF] bg-[transparent] px-2.5 py-0.5 text-xs font-semibold text-[#002E66]'
                    >
                      {item?.emailCampaignTag?.name}
                    </span>
                  ))
                } else {
                  return (
                    <span className='rounded-lg border border-[#66ABFF] bg-[transparent] px-2.5 py-0.5 text-xs font-semibold text-[#002E66]'>
                      N/A
                    </span>
                  )
                }
              })()}
            </div>
          </div>
        </div>
        <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
          <MetricCard
            title='Email Open Rate'
            value={leadData?.open_rate ? `${leadData.open_rate}%` : '0%'}
            count=''
            countType=''
            percentage={leadData?.open_rate ? `${leadData.open_rate}%` : '0%'}
            isPositive={true}
            bgColor='bg-[#EAF0FF]'
            tooltipText='Percentage of emails opened - Shows how often this contact opens emails.'
          />

          <MetricCard
            title='Email Click Rate'
            value={leadData?.click_rate ? `${leadData.click_rate}%` : '0%'}
            count=''
            countType=''
            bgColor='bg-[#EEF7E8]'
            tooltipText='Percentage of links clicked - Tracks how often this contact clicks links in emails.'
            tooltipPosition='right'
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
