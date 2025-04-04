import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import {
  device_type,
  formatClickStreamData
} from '@/context/analytics-context/types'
import { ChartOptions } from 'chart.js'
import { Info, Loader, Monitor, Smartphone, Tablet } from 'lucide-react'
import React from 'react'
import { Scatter } from 'react-chartjs-2'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const ClickStreamGraph = () => {
  const params = useParams()
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { clickStramData, isFetching, filters } =
    analyticsState.analytics.clickStream

  const handleFilterChange = (device_type: device_type) => {
    analyticsDispatch({
      type: 'UPDATE_FILTERS',
      payload: {
        graphType: 'clickStream',
        filters: { device_type }
      }
    })
  }

  const getExploreLink = () => {
    return `/subaccount/${params.subaccountId}/landings/${params.landingId}/analytics/click-stream`
  }

  const { chartData, options, backgroundPlugin } =
    formatClickStreamData(clickStramData)

  // const handleFilterChange = (device_type: device_type) => {
  //   analyticsDispatch({
  //     type: 'UPDATE_FILTERS',
  //     payload: {
  //       graphType: 'clickStream',
  //       filters: {
  //         device_type
  //       }
  //     }
  //   })
  // }

  return (
    <div className='rounded-lg border border-slate-200 bg-white p-5 shadow-sm'>
      <div className='border-slate-250 flex items-center gap-2 border-b pb-4'>
        <div className='flex w-full items-center justify-between'>
          <div className='flex items-center'>
            <div className='mr-2 flex items-center gap-2'>
              <Image
                src='/images/clickstreamlogo.svg'
                alt='Regional Map Icon'
                width={48}
                height={48}
                className='text-slate-600'
              />
              <h3 className='font-semibold capitalize text-slate-700'>
                Clickstream Analytics
              </h3>
            </div>
            <Info />
          </div>
          <Link
            href={getExploreLink()}
            className='rounded-md px-4 py-2 text-blue-600 hover:bg-blue-50'
          >
            Explore
          </Link>
        </div>
      </div>

      <div className='my-4'>
        <ToggleGroup
          value={filters.device_type}
          onValueChange={(value: device_type) => handleFilterChange(value)}
          className='block w-fit rounded-none border *:rounded-none'
          type='single'
          disabled={isFetching}
          // disabled={isFetching}
        >
          <ToggleGroupItem value={device_type.desktop}>
            <Monitor
              className='!h-6 !w-6'
              fill={
                filters.device_type === device_type.desktop
                  ? 'rgba(46, 108, 255, 1)'
                  : 'none'
              }
              stroke={
                filters.device_type === device_type.desktop
                  ? 'rgba(46, 108, 255, 1)'
                  : '#64748b'
              }
            />
          </ToggleGroupItem>
          <ToggleGroupItem value={device_type.tab}>
            <Tablet
              className='!h-6 !w-6'
              fill={
                filters.device_type === device_type.tab
                  ? 'rgba(46, 108, 255, 1)'
                  : 'none'
              }
              stroke={
                filters.device_type === device_type.tab
                  ? 'rgba(46, 108, 255, 1)'
                  : '#64748b'
              }
            />
          </ToggleGroupItem>
          <ToggleGroupItem value={device_type.mobile}>
            <Smartphone
              className='!h-6 !w-6'
              fill={
                filters.device_type === device_type.mobile
                  ? 'rgba(46, 108, 255, 1)'
                  : 'none'
              }
              stroke={
                filters.device_type === device_type.mobile
                  ? 'rgba(46, 108, 255, 1)'
                  : '#64748b'
              }
            />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      <div className='h-[400px] w-full'>
        {isFetching ? (
          <div className='flex h-full w-full items-center justify-center'>
            <Loader className='animate-spin' />
          </div>
        ) : (
          <Scatter
            data={chartData}
            options={options as unknown as ChartOptions<'scatter'>}
            plugins={[backgroundPlugin]}
          />
        )}
      </div>
    </div>
  )
}

export default ClickStreamGraph
