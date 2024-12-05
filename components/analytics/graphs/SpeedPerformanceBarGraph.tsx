import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { Info, Loader, Monitor, Smartphone, Tablet } from 'lucide-react'
import { Bar } from 'react-chartjs-2'
import React from 'react'
import {
  device_type,
  formatSpeedperformanceData
} from '@/context/analytics-context/types'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const SpeedPerformanceBarGraph = () => {
  const { analyticsState, analyticsDispatch } = useAnalytics()

  const { isFetching, filters, cumulativeData } =
    analyticsState.analytics.speed_performance

  const { barData, barOptions } = formatSpeedperformanceData(
    analyticsState.analytics.speed_performance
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
              <h3 className='font-semibold capitalize text-slate-700'>
                Speed Performance
              </h3>
            </div>
            <Info />
          </div>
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
          </div>
        )}
      </div>
    </div>
  )
}

export default SpeedPerformanceBarGraph
