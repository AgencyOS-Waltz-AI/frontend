'use client'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import useFetchImpactOnEngagement from '@/hooks/business-logic-hooks/useFetchImpactOnEngagement'
import { Loader, Monitor, Smartphone, Tablet } from 'lucide-react'
import dynamic from 'next/dynamic'
import React from 'react'
import {
  formatImpactOnEngagementData,
  device_type
} from '@/context/analytics-context/types'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false })

interface ImpactOnEngagementGraphProps {
  title?: string
}

const ImpactOnEngagementGraph = ({
  title = 'Impact on User Engagement'
}: ImpactOnEngagementGraphProps) => {
  useFetchImpactOnEngagement()
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { impact_on_user_engagement, speed_performance } =
    analyticsState.analytics

  const showNoDataMessage =
    !impact_on_user_engagement.isFetching &&
    (!impact_on_user_engagement.data ||
      !Array.isArray(impact_on_user_engagement.data) ||
      impact_on_user_engagement.data.length === 0)

  const handleFilterChange = (device_type: device_type) => {
    analyticsDispatch({
      type: 'UPDATE_FILTERS',
      payload: {
        graphType: 'impact_on_user_engagement',
        filters: { device_type }
      }
    })
  }

  const { series, options } = formatImpactOnEngagementData(
    impact_on_user_engagement
  )
  //  const { series, options, legendData } = formatImpactOnEngagementData(impact_on_user_engagement)

  return (
    <div className='rounded-lg border border-slate-200 bg-white p-5 shadow-sm'>
      <h3 className='mb-8 font-semibold text-slate-700'>{title}</h3>
      {/* <div className='mb-4'> */}
      <div className='my-4'>
        <ToggleGroup
          value={impact_on_user_engagement.filters.device_type}
          onValueChange={(value: device_type) => handleFilterChange(value)}
          className='block w-fit rounded-none border *:rounded-none'
          type='single'
          disabled={
            impact_on_user_engagement.isFetching || speed_performance.isFetching
          }
        >
          <ToggleGroupItem value={device_type.desktop}>
            <Monitor className='h-4 w-4' />
          </ToggleGroupItem>
          <ToggleGroupItem value={device_type.tab}>
            <Tablet className='h-4 w-4' />
          </ToggleGroupItem>
          <ToggleGroupItem value={device_type.mobile}>
            <Smartphone className='h-4 w-4' />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
      <div className='h-[400px] w-full'>
        {impact_on_user_engagement.isFetching ||
        speed_performance.isFetching ? (
          <div className='flex h-full w-full items-center justify-center'>
            <Loader className='animate-spin' />
          </div>
        ) : showNoDataMessage ? (
          <div className='flex h-full w-full items-center justify-center'>
            <p className='text-slate-500'>No data available</p>
          </div>
        ) : (
          <Chart
            options={options}
            series={series}
            type='scatter'
            height='100%'
          />
        )}
      </div>
      {impact_on_user_engagement.cumulativeData && (
        <div className='mt-4 flex gap-4'>
          <div className='flex items-center gap-2'>
            <div className='h-4 w-4 rounded bg-[#1DB118]'></div>
            <span className='text-sm text-slate-600'>
              {impact_on_user_engagement.cumulativeData?.good_time_string ||
                '<2 seconds; Good'}
            </span>
          </div>
          <div className='flex items-center gap-2'>
            <div className='h-4 w-4 rounded bg-[#FFDE2E]'></div>
            <span className='text-sm text-slate-600'>
              {impact_on_user_engagement.cumulativeData?.average_time_string ||
                '2-4 seconds; Average'}
            </span>
          </div>
          <div className='flex items-center gap-2'>
            <div className='h-4 w-4 rounded bg-[#FF542E]'></div>
            <span className='text-sm text-slate-600'>
              {impact_on_user_engagement.cumulativeData?.bad_time_string ||
                '>4 seconds; Bad'}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}

export default ImpactOnEngagementGraph
