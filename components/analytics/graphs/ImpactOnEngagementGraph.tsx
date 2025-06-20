'use client'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import dynamic from 'next/dynamic'
import React, { useEffect, useMemo } from 'react'
import {
  formatImpactOnEngagementData,
  device_type,
} from '@/context/analytics-context/types'
import HeaderWithToggleGroup from '@/components/shared/Header/HeaderWithToggleGroup'
import { MainLoader } from '@/components/ui/loading_'
import { NotFound } from '@/components/ui/not-found'

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false })

interface ImpactOnEngagementGraphProps {
  title?: string
  onFiltersChange?: () => void
  isFetching?: boolean
  onDeviceTypeChange?: (componentType: string, device_type: string) => void

}

const ImpactOnEngagementGraph = ({
  title = 'Impact on User Engagement',
  isFetching,
  onDeviceTypeChange
}: ImpactOnEngagementGraphProps) => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { impact_on_user_engagement } = analyticsState.analytics

  const showNoDataMessage =
    !impact_on_user_engagement.isFetching &&
    impact_on_user_engagement.continents?.length === 0 &&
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

    onDeviceTypeChange?.('impact_on_user_engagement', device_type)

  }

  const { series, options } = useMemo(
    () => formatImpactOnEngagementData(impact_on_user_engagement),
    [impact_on_user_engagement]
  )

  useEffect(() => {
    if (series.length > 0) {
      analyticsDispatch({
        type: 'SET_EXPORTABLE_CHARTS_DATA',
        payload: {
          title,
          options,
          series
        }
      })
    }
  }, [series, options, analyticsDispatch, title])

  return (
    <div className='rounded-lg border border-slate-200 bg-white p-5 shadow-sm'>
      <h3 className='mb-4 border-b border-slate-200 pb-4 font-semibold text-slate-700'>
        {title}
      </h3>
      <HeaderWithToggleGroup
        deviceType={
          impact_on_user_engagement.filters.device_type as device_type
        }
        onDeviceChange={handleFilterChange}
        // isLoading={impact_on_user_engagement.isFetching || speed_performance.isFetching}
      />
      <div className='h-[400px] w-full'>
        {isFetching ? (
          <div className='flex h-full w-full items-center justify-center'>
            <MainLoader />
          </div>
        ) : showNoDataMessage ? (
          <div className='flex sm:h-full w-full items-center justify-center'>
            <NotFound />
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
