'use client'

import React, { useEffect, useState } from 'react'
import { Send } from 'lucide-react'
import Button from '@/components/ui/Button'
import { useRouter } from 'next/navigation'
import { useCRM } from '@/context/crm-context/CRMContext'
import moment from 'moment'
import Image from 'next/image'
import { clearSelectedEmails } from '@/utils/utils'
import { useAudienceGrowth } from '@/hooks/business-logic-hooks/useAudienceGrowth'
interface TagRowProps {
  count: string
  tag: string
  onSendEmail: () => void
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function CRMTags({ tagStats, loading }: any) {
  const navigate = useRouter()
  const { crmState, crmDispatch } = useCRM()
  const [formattedDateRange, setFormattedDateRange] = useState('')
  const { audienceData, isLoading } = useAudienceGrowth()

  useEffect(() => {
    if (crmState?.datePicker?.dateRange[0]) {
      const startDate = moment(
        crmState?.datePicker?.dateRange[0]?.startDate
      ).format('DD MMM HH:mm')
      const endDate = moment(
        crmState?.datePicker?.dateRange[0]?.endDate
      ).format('DD MMM HH:mm')
      setFormattedDateRange(`${startDate} - ${endDate}`)
    }
  }, [/*crmState?.datePicker.dateRange*/ crmState?.datePicker.isApplyFilter])

  const TagRow = ({ count, tag, onSendEmail }: TagRowProps) => (
    <div className='flex items-center justify-between py-3'>
      <div className='flex items-center gap-4'>
        <span className='text-2xl font-semibold text-[#1D2126]'>{count}</span>
        <span className='cursor-pointer rounded-lg border border-[#66ABFF] bg-transparent px-3 py-0.5 text-sm font-medium text-[#002E66] hover:underline'>
          {tag === 'Untagged' ? 'Not Assigned' : tag}
        </span>
      </div>
      <Button
        variant='ghost'
        onClick={onSendEmail}
        className='flex items-center gap-2 font-medium text-[#5C6167] hover:bg-transparent'
      >
        <Send className='h-5 w-5' />
        Create Campaign
      </Button>
    </div>
  )

  return (
    <div className='mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4'>
      {/* Tags Section */}
      <div className='rounded-xl border border-[#E3E5E8] sm:col-span-2'>
        <div className='flex items-center justify-between p-4'>
          <div>
            <h2 className='text-lg font-semibold text-[#1D2126] 2xl:text-xl'>
              Tags
            </h2>
            <p className='mt-1 text-sm text-[#5C6167]'>
              Your contacts, organized by your tags.
            </p>
          </div>
          <Button
            onClick={() => navigate.push('/crm/tags')}
            className='bg-transparent text-base font-semibold text-[#FE6434] hover:bg-transparent hover:text-[#FE6434]/90'
          >
            View All
          </Button>
        </div>
        <hr className='border-[#E3E5E8]' />

        <div className='overflow-y-scoll max-h-52 min-h-52 p-4'>
          {loading ? (
            <div className='flex h-full max-h-52 min-h-52 items-center justify-center'>
              <div className='h-6 w-6 animate-spin rounded-full border-b-2 border-blue-500'></div>
            </div>
          ) : tagStats && tagStats.length > 0 ? (
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            tagStats?.slice(0, 3)?.map((tag: any, index: number) => (
              <TagRow
                key={index}
                count={tag?.totalLeads}
                tag={tag?.tagName}
                onSendEmail={() => {
                  clearSelectedEmails()
                  crmDispatch({
                    type: 'SET_CAMPAIGN_INCLUDED_TAGS',
                    payload: {
                      campaignIncludedTags: [
                        { id: tag?.id, name: tag?.tagName }
                      ]
                    }
                  })
                  localStorage.setItem('massEmail', 'false')
                  crmDispatch({
                    type: 'SET_IS_COMPAIGN_CREATE_MODAL',
                    payload: true
                  })
                }}
              />
            ))
          ) : (
            <div className='flex h-full max-h-52 min-h-52 items-center justify-center'>
              <p className='text-gray-500'>No data available</p>
            </div>
          )}
        </div>
      </div>

      {/* Audience Growth Section */}
      <div className='flex flex-col justify-between rounded-xl border border-[#E3E5E8] p-3'>
        <div className='flex flex-col'>
          <h2 className='text-lg font-semibold text-[#1D2126] 2xl:text-xl'>
            Audience growth
          </h2>
          <p className='mt-1 text-sm text-[#5C6167]'>{formattedDateRange}</p>

          <div className='mt-6'>
            {isLoading ? (
              <div className='flex h-[120px] items-center justify-center'>
                <div className='h-6 w-6 animate-spin rounded-full border-b-2 border-blue-500'></div>
              </div>
            ) : (
              <div className='flex items-baseline justify-between'>
                <span className='text-2xl font-bold text-[#1D2126] xl:text-4xl'>
                  {audienceData?.total_count || 0}
                </span>
                {/* <span className='text-lg text-green-500'>
                  {audienceData?.growth_percentage
                    ? `+${audienceData.growth_percentage.toFixed(1)}%`
                    : '+0%'}
                </span> */}
              </div>
            )}
          </div>
        </div>
        <div className='relative mt-6 h-[120px]'>
          {!isLoading && (
            <Image
              src='/images/growth-chart.png'
              alt='Audience Growth Chart'
              className='h-full w-full object-cover'
              width={100}
              height={100}
            />
          )}
        </div>
      </div>

      {/* Send Mass Emails Card */}
      <div className='rounded-xl bg-gradient-to-r from-[#FE6434] to-[#933214] p-4 text-white'>
        <div className='relative flex h-28 items-start justify-start md:h-32'>
          <Image
            src='/images/email-icon.svg'
            alt='Email Icon'
            className='absolute -left-6 h-28 w-28 object-cover md:-left-6 md:h-32 md:w-32'
            width={32}
            height={32}
          />
        </div>
        <h2 className='mb-3 text-base font-semibold'>Send Mass Emails</h2>
        <p className='mb-3 text-sm text-white'>
          Just in one minute you can send your email over all leads
        </p>
        <Button
          onClick={() => {
            localStorage.setItem('massEmail', 'true')
            crmDispatch({
              type: 'SET_IS_COMPAIGN_CREATE_MODAL',
              payload: true
            })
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
          }}
          className='bg-transparent p-0 text-lg text-white underline underline-offset-4 hover:bg-transparent hover:text-white/90'
        >
          Send Now
        </Button>
      </div>
    </div>
  )
}
