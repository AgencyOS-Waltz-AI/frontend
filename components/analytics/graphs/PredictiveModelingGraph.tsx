'use client'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { Info, Monitor, Smartphone, Tablet } from 'lucide-react'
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
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip'
import { useIsMobile } from '@/hooks/use-mobile'
import { MainLoader } from '@/components/ui/loading_'
import { NotFound } from '@/components/ui/not-found'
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
  const isMobile = useIsMobile()

  const getExploreLink = () => {
    return `/subaccount/${params.subaccountId}/landings/${params.landingId}/analytics/predictive-modeling`
  }

  //const { handleSelectedlandingPageIdChange } = useFetchPredictiveModeling()
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { isFetching, filters, data } =
    analyticsState.analytics.predictive_modeling

  // console.log('data', data)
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
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const availableRegions = Array.isArray(data)
    ? [...new Set(data.map(d => d.region))]
    : []

  // console.log('Available Regions:', availableRegions)

  // Get formatted data based on modeling type
  const getFilteredData = () => {
    if (!data) return null

    switch (filters.modeling_data_type) {
      case 'historical':
        return {
          historical_data: data.historical_data || [],
          predicted_data: []
        }
      case 'predictive':
        return {
          historical_data: [],
          predicted_data: data.predicted_data || []
        }
      default: // both
        return {
          historical_data: data.historical_data || [],
          predicted_data: data.predicted_data || []
        }
    }
  }

  // Get formatted data using our helper function
  const { series, options } = formatPredictiveModelingData(
    getFilteredData(),
    filters.period || 'last month',
    filters.modeling_data_type || 'historical'
  )

  // console.log('Formatted Data:', {
  //   series,
  //   hasData: series?.some(s => s.data?.length > 0)
  // })

  const filteredData = getFilteredData()
  const showNoDataMessage =
    !isFetching &&
    !filteredData?.historical_data.length &&
    !filteredData?.predicted_data.length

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
            {/* {showInfo && <Info />} */}
            {showInfo && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div
                      role='button'
                      tabIndex={0}
                      onClick={e => {
                        if (isMobile) {
                          e.preventDefault()
                          const tooltip =
                            e.currentTarget.parentElement?.querySelector(
                              '[role="tooltip"]'
                            )
                          if (tooltip) {
                            const currentState =
                              tooltip.getAttribute('data-state')
                            tooltip.setAttribute(
                              'data-state',
                              currentState === 'open' ? 'closed' : 'open'
                            )
                          }
                        }
                      }}
                      className='cursor-pointer'
                    >
                      <Info />
                    </div>
                  </TooltipTrigger>
                  <TooltipContent
                    side='bottom'
                    align='center'
                    variant='custom'
                    onPointerDown={e => isMobile && e.preventDefault()}
                    onPointerDownOutside={e => {
                      if (isMobile) {
                        e.preventDefault()
                        const tooltip = e.target as HTMLElement
                        tooltip.setAttribute('data-state', 'closed')
                      }
                    }}
                  >
                    <p>
                      Leverage machine learning to forecast user actions and
                      personalize experiences in real-time.
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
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
          className='block w-fit rounded-lg border *:rounded-none'
          type='single'
          disabled={isFetching}
          // disabled={isFetching}
          variant='custom'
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

      {/* <div className='aspect-video w-full'> */}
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
