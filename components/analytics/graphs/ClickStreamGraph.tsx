import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { formatClickStreamData } from '@/context/analytics-context/types'
import { ChartOptions } from 'chart.js'
import { Info, Loader } from 'lucide-react'
import React from 'react'
import { Scatter } from 'react-chartjs-2'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import Image from 'next/image'

const ClickStreamGraph = () => {
  const params = useParams()

  const getExploreLink = () => {
    return `/subaccount/${params.subaccountId}/landings/${params.landingId}/analytics/click-stream`
  }

  const { analyticsState } = useAnalytics()

  const { clickStramData, isFetching } = analyticsState.analytics.clickStream

  const { chartData, options } = formatClickStreamData(clickStramData)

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
    <div className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
      <div className='border-slate-250 -mx-4 mb-4 flex items-center gap-2 border-b px-4 pb-4'>
        <div className='flex w-full items-center justify-between'>
          <div className='flex items-center'>
            <div className='mr-2 flex items-center gap-2'>
              <Image
                src={`/images/clickstreamlogo.svg`}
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
      {/* <div className=''>
        <ToggleGroup
          value={
            analyticsState.analytics.speed_performance.filters.device_type
          }
          onValueChange={(value: device_type) => handleFilterChange(value)}
          className='block w-fit rounded-none border *:rounded-none'
          type='single'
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
      </div> */}
      <div className='aspect-video w-full'>
        {isFetching ? (
          <div className='flex h-[100%] w-[100%] items-center justify-center'>
            <Loader className='animate-spin' />
          </div>
        ) : (
          <Scatter
            data={chartData}
            options={options as unknown as ChartOptions<'scatter'>}
          />
        )}
      </div>
    </div>
  )
}

export default ClickStreamGraph
