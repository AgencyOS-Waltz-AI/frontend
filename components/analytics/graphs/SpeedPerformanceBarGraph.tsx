'use client'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { Info } from 'lucide-react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import React, { useEffect, useMemo } from 'react'
import Image from 'next/image'
import {
  device_type,
  formatSpeedperformanceData
} from '@/context/analytics-context/types'
import HeaderWithToggleGroup from '@/components/shared/Header/HeaderWithToggleGroup'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip'
import { useIsMobile } from '@/hooks/use-mobile'
import { MainLoader } from '@/components/ui/loading_'
import { NotFound } from '@/components/ui/not-found'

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
  isFetchingSpeedPerformance?: boolean
  onDeviceTypeChange?: (componentType: string, device_type: string) => void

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
  imageUrl = '/images/speedperformancelogo.svg',
  isFetchingSpeedPerformance,
  onDeviceTypeChange
}: SpeedPerformanceProps) => {
  const params = useParams()
  const isMobile = useIsMobile()

  const getExploreLink = () => {
    return `/subaccount/${params.subaccountId}/landings/${params.landingId}/analytics/speed-performance`
  }

  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { isFetching, filters, cumulativeData, continents } =
    analyticsState.analytics.speed_performance

  const { series, options } = useMemo(
    () =>
      formatSpeedperformanceData(
        analyticsState.analytics.speed_performance,
        avg_page_load,
        avg_server_respnse
      ),
    [
      analyticsState.analytics.speed_performance,
      avg_page_load,
      avg_server_respnse
    ]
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

  const showNoDataMessage =
    !isFetching &&
    (continents.length === 0
      ? !cumulativeData || series?.length === 0
      : series.length === 0)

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

  return (
    <div className={className}>
      <div className={`${headerClassName} mb-4`}>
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
                      Measure page load times and responsiveness to enhance user
                      experience and retention.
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
      <HeaderWithToggleGroup
        deviceType={filters.device_type as device_type}
        onDeviceChange={handleFilterChange}
        // isLoading={isFetching}
      />

      <div className='aspect-video w-full'>
        {isFetchingSpeedPerformance ? (
          <div className='flex h-full w-full items-center justify-center'>
            <MainLoader />
          </div>
        ) : showNoDataMessage ? (
          <div className='flex sm:h-full w-full items-center justify-center'>
            <NotFound />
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
