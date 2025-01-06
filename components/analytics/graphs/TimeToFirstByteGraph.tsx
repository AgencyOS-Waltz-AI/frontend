'use client'
import { Loader } from 'lucide-react'
import dynamic from 'next/dynamic'
import React from 'react'
import {
  DatewiseData,
  device_type,
  formatTimeToFirstByteData
} from '@/context/analytics-context/types'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import HeaderWithToggleGroup from '@/components/shared/Header/HeaderWithToggleGroup'

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false })

interface TimeToFirstByteGraphProps {
  datewiseData: DatewiseData[]
  title?: string
  showExploreButton?: boolean
  isFetching?: boolean
}

const TimeToFirstByteGraph = ({
  datewiseData,
  title = 'Time to First Byte (TTFB)',
  isFetching = false
}: TimeToFirstByteGraphProps) => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { filters } = analyticsState.analytics.speed_performance

  const showNoDataMessage =
    !isFetching && (!datewiseData || datewiseData.length === 0)

  const handleFilterChange = (device_type: device_type) => {
    analyticsDispatch({
      type: 'UPDATE_FILTERS',
      payload: {
        graphType: 'speed_performance',
        filters: { device_type }
      }
    })
  }

  const { series, options } = formatTimeToFirstByteData(
    datewiseData,
    filters.period
  )

  return (
    <div className='rounded-lg border border-slate-200 bg-white p-5 shadow-sm'>
      {/* <div className='border-slate-250 -mx-4 mb-4 flex items-center justify-between border-b 
      px-4 pb-4'>
        <div className='flex items-center'>
          <div className='mr-2 flex items-center gap-2'></div> */}

      <h3 className='mb-8 font-semibold text-slate-700'>{title}</h3>

      <HeaderWithToggleGroup  
        // title={title}
        deviceType={filters.device_type as device_type}
        onDeviceChange={handleFilterChange}
        isLoading={isFetching}
      />
      {/* <div className='aspect-video w-full'> */}
      <div className='h-[400px] w-full'>
        {isFetching ? (
          <div className='flex h-full w-full items-center justify-center'>
            <Loader className='animate-spin' />
          </div>
        ) : showNoDataMessage ? (
          <div className='flex h-full w-full items-center justify-center'>
            <p className='text-slate-500'>No data available</p>
          </div>
        ) : (
          <Chart options={options} series={series} type='area' height='100%' />
        )}
      </div>
    </div>
  )
}

export default TimeToFirstByteGraph
