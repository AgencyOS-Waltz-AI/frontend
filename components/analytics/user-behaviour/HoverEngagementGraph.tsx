import React from 'react'
import { Loader } from 'lucide-react'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { analyticsType } from '@/context/analytics-context/types'
import { ResponseUserBehaviourHoverEngagement } from '@/lib/services'

const HoverEngagementGraph = ({
  identifier,
  iframes,
  data,
  analyticsType,
  title
}: {
  identifier: string
  iframes: { [key: string]: string }
  data: ResponseUserBehaviourHoverEngagement
  analyticsType: analyticsType
  title: string
}) => {
  const { analyticsState } = useAnalytics()
  const { isFetching } = analyticsState.analytics[analyticsType]

  return (
    <div className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
      {/* Header Section */}
      <div className='border-slate-250 -mx-4 mb-4 flex items-center gap-2 border-b px-4 pb-4'>
        <div className='flex w-full items-center justify-between'>
          <div className='flex items-center'>
            <h3 className='font-semibold capitalize text-slate-700'>
              {title}
            </h3>
          </div>
        </div>
      </div>

      {isFetching ? (
        <div className='flex h-[400px] w-full items-center justify-center'>
          <Loader className='animate-spin' />
        </div>
      ) : !data || Object.keys(data).length === 0 ? (
        <div className='flex h-[400px] w-full items-center justify-center'>
          <p className='text-center text-gray-500'>No data available</p>
        </div>
      ) : (
        <>
          {/* Heatmap Image Section */}
          <div className='mb-4 overflow-hidden rounded-lg border border-slate-200'>
            <iframe
              src={iframes[identifier]}
              title='Heatmap'
              className='h-[400px] w-full border-none'
            />
          </div>

          {/* Statistics Section */}
          <div className='grid grid-cols-4 gap-4'>
            <div className='flex flex-col items-center rounded-lg border p-4'>
              <p className='text-2xl font-bold text-slate-700'>
                {data?.nb_of_users}
              </p>
              <p className='text-sm text-slate-500'>Users</p>
            </div>
            <div className='flex flex-col items-center rounded-lg border p-4'>
              <p className='text-2xl font-bold text-slate-700'>
                {data?.avg_duration_on_page}
              </p>
              <p className='text-sm text-slate-500'>Average duration</p>
            </div>
            <div className='flex flex-col items-center rounded-lg border p-4'>
              <p className='text-2xl font-bold text-slate-700'>
                {data?.nb_of_actions}
              </p>
              <p className='text-sm text-slate-500'>Total clicks</p>
            </div>
            <div className='flex flex-col items-center rounded-lg border p-4'>
              <p className='text-2xl font-bold text-slate-700'>62.2%</p>
              <p className='text-sm text-slate-500'>Misclick rate</p>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default HoverEngagementGraph
