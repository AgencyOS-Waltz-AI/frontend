'use client'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { Info, Loader, Monitor, Smartphone, Tablet } from 'lucide-react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import React from 'react'
import Image from 'next/image'
import {
  device_type,
  formatSpeedperformanceData
} from '@/context/analytics-context/types'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

// Dynamically import ApexCharts to avoid SSR issues
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false })

interface SpeedPerformanceProps {
  avg_page_load: boolean
  avg_server_respnse: boolean
  title: string
  showExploreButton?: boolean
  showImage?: boolean
  showInfo?: boolean
  className?: string
  headerClassName?: string
  contentClassName?: string
  imageUrl?: string
}

const SpeedPerformanceBarGraph = ({
  avg_page_load,
  avg_server_respnse,
  title,
  showExploreButton = true,
  showImage = true,
  showInfo = true,
  className = 'rounded-lg border border-slate-200 bg-white p-5 shadow-sm',
  headerClassName = 'border-slate-250 flex items-center gap-2 border-b pb-4',
  contentClassName = 'my-4',
  imageUrl = '/images/speedperformancelogo.svg'
}: SpeedPerformanceProps) => {
  const params = useParams()

  const getExploreLink = () => {
    return `/subaccount/${params.subaccountId}/landings/${params.landingId}/analytics/speed-performance`
  }

  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { isFetching, filters, cumulativeData } =
    analyticsState.analytics.speed_performance

  // Get formatted data using our helper function
  const { series, options } = formatSpeedperformanceData(
    analyticsState.analytics.speed_performance,
    avg_page_load,
    avg_server_respnse
  )

  const showNoDataMessage =
    !isFetching && (!cumulativeData || series.length === 0)

  const handleFilterChange = (device_type: device_type) => {
    analyticsDispatch({
      type: 'UPDATE_FILTERS',
      payload: {
        graphType: 'speed_performance',
        filters: { device_type }
      }
    })
  }

  return (
    <div className={className}>
      <div className={headerClassName}>
        <div className='flex w-full items-center justify-between'>
          <div className='flex items-center'>
            {showImage && (
              <div className='mr-2 flex items-center gap-2'>
                <Image
                  src={imageUrl}
                  alt='Graph Icon'
                  width={48}
                  height={48}
                  className='text-slate-600'
                />
                <h3 className='font-semibold capitalize text-slate-700'>
                  {title}
                </h3>
              </div>
            )}
            {!showImage && (
              <h3 className='font-semibold capitalize text-slate-700'>
                {title}
              </h3>
            )}
            {showInfo && <Info />}
          </div>
          {showExploreButton && (
            <Link
              href={getExploreLink()}
              className='rounded-md px-4 py-2 text-blue-600 hover:bg-blue-50'
            >
              Explore
            </Link>
          )}
        </div>
      </div>

      <div className={contentClassName}>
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

      <div className='aspect-video w-full'>
        {isFetching ? (
          <div className='flex h-full w-full items-center justify-center'>
            <Loader className='animate-spin' />
          </div>
        ) : showNoDataMessage ? (
          <div className='flex h-full w-full items-center justify-center'>
            <p className='text-slate-500'>No data available</p>
          </div>
        ) : (
          <div>
            <Chart options={options} series={series} type='bar' height={350} />
            {avg_page_load && (
              <div className='my-1 flex flex-wrap items-center justify-around gap-1 text-sm'>
                <div className='flex items-center gap-2'>
                  <span className='h-3 w-3 bg-[#1DB118]' />
                  <span>
                    {cumulativeData?.good_page_load_time || '<2 seconds; Good'}
                  </span>
                </div>
                <div className='flex items-center gap-2'>
                  <span className='h-3 w-3 bg-[#FFDE2E]' />
                  <span>
                    {cumulativeData?.average_page_load_time ||
                      '2-4 seconds; Average'}
                  </span>
                </div>
                <div className='flex items-center gap-2'>
                  <span className='h-3 w-3 bg-[#FF542E]' />
                  <span>
                    {cumulativeData?.bad_page_load_time || '>4 seconds; Bad'}
                  </span>
                </div>
              </div>
            )}
            {avg_server_respnse && (
              <div className='my-1 flex flex-wrap items-center justify-around gap-1 text-sm'>
                <div className='flex items-center gap-2'>
                  <span className='h-3 w-3 bg-[#1DB118]' />
                  <span>
                    {cumulativeData?.good_server_time || '<2 seconds; Good'}
                  </span>
                </div>
                <div className='flex items-center gap-2'>
                  <span className='h-3 w-3 bg-[#FFDE2E]' />
                  <span>
                    {cumulativeData?.average_server_time ||
                      '2-4 seconds; Average'}
                  </span>
                </div>
                <div className='flex items-center gap-2'>
                  <span className='h-3 w-3 bg-[#FF542E]' />
                  <span>
                    {cumulativeData?.bad_server_time || '>4 seconds; Bad'}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default SpeedPerformanceBarGraph
