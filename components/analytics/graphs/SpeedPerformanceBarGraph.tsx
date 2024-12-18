import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { Info, Loader, Monitor, Smartphone, Tablet } from 'lucide-react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { Bar } from 'react-chartjs-2'
import React from 'react'
import Image from 'next/image'
import {
  device_type,
  formatSpeedperformanceData
} from '@/context/analytics-context/types'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

interface SpeedPerformanceProps {
  avg_page_load: boolean
  avg_server_respnse: boolean
  title: string
  showExploreButton?: boolean
}

const SpeedPerformanceBarGraph = ({
  avg_page_load,
  avg_server_respnse,
  title,
  showExploreButton = true
}: SpeedPerformanceProps) => {
  const params = useParams()

  const getExploreLink = () => {
    return `/subaccount/${params.subaccountId}/landings/${params.landingId}/analytics/speed-performance`
  }

  const { analyticsState, analyticsDispatch } = useAnalytics()

  const { isFetching, filters, cumulativeData } =
    analyticsState.analytics.speed_performance

  const { barData, barOptions } = formatSpeedperformanceData(
    analyticsState.analytics.speed_performance,
    avg_page_load,
    avg_server_respnse
  )

  const handleFilterChange = (device_type: device_type) => {
    analyticsDispatch({
      type: 'UPDATE_FILTERS',
      payload: {
        graphType: 'speed_performance',
        filters: {
          device_type
        }
      }
    })
  }

  return (
    <div className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
      <div className='border-slate-250 -mx-4 mb-4 flex items-center gap-2 border-b px-4 pb-4'>
        <div className='flex w-full items-center justify-between'>
          <div className='flex items-center'>
            <div className='mr-2 flex items-center gap-2'>
              <Image
                src={`/images/speedperformancelogo.svg`}
                alt='Regional Map Icon'
                width={48}
                height={48}
                className='text-slate-600'
              />
              <h3 className='font-semibold capitalize text-slate-700'>
                {title}
              </h3>
            </div>
            <Info />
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
      <div className=''>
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
          <div className='flex h-[100%] w-[100%] items-center justify-center'>
            <Loader className='animate-spin' />
          </div>
        ) : (
          <div className=''>
            <Bar data={barData} options={barOptions} />
            {avg_page_load && (
              <div className='my-1 flex flex-wrap items-center justify-around gap-1'>
                <p className='flex items-center gap-1 text-sm text-[#54AA19]'>
                  ●{' '}
                  <span className='text-xs text-[#010101]'>
                    {cumulativeData?.good_page_load_time}
                  </span>
                </p>
                <p className='flex items-center gap-1 text-sm text-[#FAD801]'>
                  ●{' '}
                  <span className='text-xs text-[#010101]'>
                    {cumulativeData?.average_page_load_time}
                  </span>
                </p>
                <p className='flex items-center gap-1 text-sm text-[#FF5C39]'>
                  ●{' '}
                  <span className='text-xs text-[#010101]'>
                    {cumulativeData?.bad_page_load_time}
                  </span>
                </p>
              </div>
            )}
            {avg_server_respnse && (
              <div className='my-1 flex flex-wrap items-center justify-around gap-1'>
                <p className='flex items-center gap-1 text-sm text-[#54AA19]'>
                  ●{' '}
                  <span className='text-xs text-[#010101]'>
                    {cumulativeData?.good_server_time}
                  </span>
                </p>
                <p className='flex items-center gap-1 text-sm text-[#FAD801]'>
                  ●{' '}
                  <span className='text-xs text-[#010101]'>
                    {cumulativeData?.average_server_time}
                  </span>
                </p>
                <p className='flex items-center gap-1 text-sm text-[#FF5C39]'>
                  ●{' '}
                  <span className='text-xs text-[#010101]'>
                    {cumulativeData?.bad_server_time}
                  </span>
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default SpeedPerformanceBarGraph
