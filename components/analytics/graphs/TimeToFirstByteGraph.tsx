'use client'
import dynamic from 'next/dynamic'
import React, { useEffect, useMemo } from 'react'
import {
  DatewiseData,
  device_type,
  formatTimeToFirstByteData
} from '@/context/analytics-context/types'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import HeaderWithToggleGroup from '@/components/shared/Header/HeaderWithToggleGroup'
import { MainLoader } from '@/components/ui/loading_'
import { NotFound } from '@/components/ui/not-found'

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false })

interface TimeToFirstByteGraphProps {
  datewiseData: DatewiseData[]
  title?: string
  showExploreButton?: boolean
  isFetching?: boolean
  isFetchingSpeedPerformance?: boolean
  onDeviceTypeChange?: (componentType: string, device_type: string) => void
}

const TimeToFirstByteGraph = ({
  datewiseData,
  title = 'Time to First Byte (TTFB)',
  isFetchingSpeedPerformance,
  onDeviceTypeChange
}: TimeToFirstByteGraphProps) => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { filters, continents } = analyticsState.analytics.speed_performance

  const showNoDataMessage =
    !isFetchingSpeedPerformance &&
    continents.length === 0 &&
    (!datewiseData || datewiseData.length === 0)

  const handleFilterChange = (device_type: device_type) => {
    analyticsDispatch({
      type: 'UPDATE_FILTERS',
      payload: {
        graphType: 'speed_performance',
        filters: { device_type }
      }
    })
    onDeviceTypeChange?.('speed_performance', device_type)

  }

  const { series, options } = useMemo(
    () => formatTimeToFirstByteData(datewiseData, filters.period, continents),
    [datewiseData, filters.period, continents]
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
      {/* <div className='border-slate-250 -mx-4 mb-4 flex items-center justify-between border-b 
      px-4 pb-4'>
        <div className='flex items-center'>
          <div className='mr-2 flex items-center gap-2'></div> */}

      <h3 className='mb-4 border-b border-slate-200 pb-4 font-semibold text-slate-700'>
        {title}
      </h3>

      <HeaderWithToggleGroup
        // title={title}
        deviceType={filters.device_type as device_type}
        onDeviceChange={handleFilterChange}
        // isLoading={isFetching}
      />
      {/* <div className='aspect-video w-full'> */}
      <div className='h-[400px] w-full'>
        {isFetchingSpeedPerformance ? (
          <div className='flex h-full w-full items-center justify-center'>
            <MainLoader />
          </div>
        ) : showNoDataMessage ? (
          <div className='flex sm:h-full w-full items-center justify-center'>
            <NotFound />
          </div>
        ) : (
          <Chart options={options} series={series} type='area' height='100%' />
        )}
      </div>
    </div>
  )
}

export default TimeToFirstByteGraph
