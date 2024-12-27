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
  formatPredictiveModelingData
} from '@/context/analytics-context/types'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
// import useFetchPredictiveModeling from '@/hooks/business-logic-hooks/useFetchPredictiveModeling'

// Dynamically import ApexCharts to avoid SSR issues
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false })

interface PredictiveModelingGraphProps {
  title: string
  showExploreButton?: boolean
  showImage?: boolean
  showInfo?: boolean
  className?: string
  headerClassName?: string
  contentClassName?: string
  imageUrl?: string
}

const PredictiveModelingGraph = ({
  title,
  showExploreButton = true,
  showImage = true,
  showInfo = true,
  className = 'rounded-lg border border-slate-200 bg-white p-5 shadow-sm',
  headerClassName = 'border-slate-250 flex items-center gap-2 border-b pb-4',
  contentClassName = 'my-4',
  imageUrl = '/images/predictiveModelingLogo.svg'
}: PredictiveModelingGraphProps) => {
  const params = useParams()

  const getExploreLink = () => {
    return `/subaccount/${params.subaccountId}/landings/${params.landingId}/analytics/predictive-modeling`
  }

  //const { handleSelectedlandingPageIdChange } = useFetchPredictiveModeling()
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { isFetching, filters, data } =
    analyticsState.analytics.predictive_modeling
  // const { selectedLandingPageId, landingPages } = analyticsState

  // console.log('Predictive Modeling Data:', {
  //   isFetching,
  //   data,
  //   isArray: Array.isArray(data),
  //   length: data?.length
  // })

  // Fetch data when component mounts or when dependencies change
  //   useEffect(() => {
  //     if (selectedLandingPageId && landingPages.isFetched) {
  //       handleSelectedlandingPageIdChange(selectedLandingPageId)
  //     }
  //   }, [selectedLandingPageId, landingPages.isFetched])

  // Fix type checking for data
  const availableRegions = Array.isArray(data)
    ? [...new Set(data.map(d => d.region))]
    : []

  // console.log('Available Regions:', availableRegions)

  // Get formatted data using our helper function
  const { series, options } = formatPredictiveModelingData(
    Array.isArray(data) ? data : [],
    filters.period,
    availableRegions
    // availableRegions.length > 0 ? availableRegions : ['Europe', 'Asia'] // Provide default regions if none available
  )

  // console.log('Formatted Data:', {
  //   series,
  //   hasData: series?.some(s => s.data?.length > 0)
  // })

  const showNoDataMessage =
    !isFetching &&
    (!data ||
      !Array.isArray(data) ||
      data.length === 0 ||
      !series ||
      series.length === 0 ||
      series.every(s => s.data.length === 0))

  // console.log('Show No Data Message:', {
  //   showNoDataMessage,
  //   conditions: {
  //     notFetching: !isFetching,
  //     noData: !data,
  //     notArray: !Array.isArray(data),
  //     emptyData: data?.length === 0,
  //     noSeries: !series,
  //     emptySeries: series?.length === 0,
  //     allSeriesEmpty: series?.every(s => s.data.length === 0)
  //   }
  // })

  const handleFilterChange = (device_type: device_type) => {
    analyticsDispatch({
      type: 'UPDATE_FILTERS',
      payload: {
        graphType: 'predictive_modeling',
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
          <Chart
            options={options}
            series={series}
            type='area'
            height='100%'
            width='100%'
          />
        )}
      </div>
    </div>
  )
}

export default PredictiveModelingGraph
