'use client'
import { Loader, Monitor, Smartphone, Tablet } from 'lucide-react'
import dynamic from 'next/dynamic'
import React from 'react'
import {
  DatewiseData,
  device_type,
  formatTimeToFirstByteData
} from '@/context/analytics-context/types'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'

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

      {/* <div className='mb-4'> */}
      <div className='my-4'>
        <ToggleGroup
          value={filters.device_type}
          onValueChange={(value: device_type) => handleFilterChange(value)}
          className='block w-fit rounded-none border *:rounded-none'
          type='single'
          disabled={isFetching}
        >
          <ToggleGroupItem value={device_type.desktop}>
            <Monitor />
          </ToggleGroupItem>
          <ToggleGroupItem value={device_type.tab}>
            <Tablet />
          </ToggleGroupItem>
          <ToggleGroupItem value={device_type.mobile}>
            <Smartphone />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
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
