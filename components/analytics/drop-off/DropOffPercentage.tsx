import React from 'react'
import { ApexOptions } from 'apexcharts'
import { Info } from 'lucide-react'
import Link from 'next/link'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { useParams } from 'next/navigation'
import Image from 'next/image'

import {
  device_type,
  DropOffPercentageStep
} from '@/context/analytics-context/types'
import HeaderWithToggleGroup from '@/components/shared/Header/HeaderWithToggleGroup'
import { truncateLabel } from '@/utils/formatLabel'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip'
import { useIsMobile } from '@/hooks/use-mobile'
import { MainLoader } from '@/components/ui/loading_'
import { NotFound } from '@/components/ui/not-found'

import dynamic from 'next/dynamic'
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false })

interface DropOffAnalysisPercentageProps {
  analyticsType: 'dropOffPercentage'
  data: DropOffPercentageStep[] | null
  title: string
  showImage?: boolean
  showInfo?: boolean
  showExploreButton?: boolean
  className?: string
  headerClassName?: string
  imageUrl?: string
  showClass?: boolean
  isTruncateLabel?: boolean
  isMainPage?: boolean
}

const DropOffAnalysisPercentage = ({
  analyticsType,
  data,
  title,
  showClass,
  imageUrl = '/images/DropOffAnalysis.svg',
  headerClassName = 'border-slate-250 flex items-center gap-2 border-b pb-4',
  showExploreButton,
  showImage = true,
  showInfo = true,
  isTruncateLabel = false,
  className = 'rounded-lg border border-slate-200 bg-white p-4 shadow-sm',
  isMainPage
}: DropOffAnalysisPercentageProps) => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { filters, isFetching } = analyticsState.analytics[analyticsType]
  const params = useParams()
  const isMobile = useIsMobile()

  const handleFilterChange = (value: device_type) => {
    analyticsDispatch({
      type: 'UPDATE_FILTERS',
      payload: {
        graphType: analyticsType,
        filters: { device_type: value }
      }
    })
  }

  const getExploreLink = () => {
    return `/subaccount/${params.subaccountId}/landings/${params.landingId}/analytics/drop-off`
  }

  // Function to create colors with decreasing opacity
  const getChartColors = (totalSections: number) => {
    return Array.from({ length: totalSections }, (_, index) => {
      // Start from 1 (full opacity) and decrease, but never go below 0.2
      const opacity = Math.max(0.2, 1 - index * (0.8 / (totalSections - 1)))
      return `rgba(25, 59, 140, ${opacity})`
    }).reverse() // Reverse to have darkest at the end
  }

  const chartColors = getChartColors(data?.length ?? 0)

  const options: ApexOptions = {
    chart: {
      type: 'bar',
      toolbar: { show: false },
      height: 350,
      stacked: true
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '100%',
        borderRadius: 0
      }
    },
    dataLabels: {
      enabled: false
    },
    xaxis: {
      categories: isTruncateLabel
        ? (data?.map(item => truncateLabel(item.label)) ?? [])
        : (data?.map(item => item.label) ?? []),
      labels: { show: false },
      axisBorder: { show: false },
      axisTicks: { show: false }
    },
    yaxis: {
      max: 100,
      labels: { show: false }
    },
    colors: chartColors,
    grid: { show: false },
    tooltip: { enabled: true },
    states: {
      hover: {
        filter: { type: 'none' }
      }
    },
    fill: {
      type: 'solid'
    }
  }

  const series = [
    {
      name: 'Progression Rate',
      data:
        data?.map((item, index) => ({
          x: item?.label,
          y: parseFloat(item?.step_proceeded_rate?.replace('%', '')),
          fillColor: chartColors[index]
        })) ?? []
    }
  ]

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
                      Understand where users abandon their journey and optimize
                      key drop-off points for better engagement.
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

      <div className='relative'>
        <div
          className={`${isMainPage ? 'overflow-x-auto' : 'overflow-x-hidden'} overflow-y-hidden`}
        >
          <div
            className={` ${isMainPage && data && data.length > 6 ? 'w-[800px]' : 'w-full'} `}
          >
            {!isFetching && (
              <div className='flex justify-between px-4'>
                {data &&
                  data.length > 0 &&
                  data.some(item => item?.step_proceeded_rate !== '0%') &&
                  data.map((item, index) => (
                    <TooltipProvider key={index}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div
                            className={`flex cursor-pointer flex-col items-center ${showClass ? 'px-1' : ''} ${
                              data.length <= 6
                                ? 'min-w-[80px] gap-2'
                                : data.length <= 8
                                  ? 'min-w-[60px] gap-1.5'
                                  : 'min-w-[50px] gap-1'
                            } `}
                          >
                            <span
                              className={`w-full truncate text-center ${
                                data.length <= 6
                                  ? 'px-2 text-xl font-bold'
                                  : data.length <= 8
                                    ? 'px-1.5 text-lg font-semibold'
                                    : 'px-1 text-base font-medium'
                              } text-gray-800`}
                            >
                              {item.step_proceeded_rate}
                            </span>
                            <span
                              className={`w-full truncate text-center ${
                                data.length <= 6
                                  ? 'px-2 text-sm font-medium'
                                  : data.length <= 8
                                    ? 'px-1.5 text-xs font-normal'
                                    : 'px-1 text-xs font-light'
                              } text-gray-600`}
                            >
                              {isTruncateLabel
                                ? truncateLabel(item.label)
                                : item.label}
                            </span>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent
                          className='border border-gray-200 bg-white p-0 shadow-lg'
                          sideOffset={5}
                        >
                          <div className='flex flex-col'>
                            <div className='w-full bg-gray-100 p-1.5'>
                              <div className='flex h-full w-full items-center justify-start'>
                                <span className="block w-full font-['Helvetica'] text-[12px] text-black">
                                  {item.label}
                                </span>
                              </div>
                            </div>
                            <div className='p-2 text-xs text-gray-600'>
                              <div className='flex items-center gap-2'>
                                <div className='h-2 w-2 rounded bg-gray-400'></div>
                                <span className="font-['Helvetica'] text-[12px] text-black">
                                  Progression Rate:{' '}
                                </span>
                                <span className='font-bold text-black'>
                                  {item.step_proceeded_rate?.replace('%', '')}
                                </span>
                              </div>
                            </div>
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  ))}
              </div>
            )}

            <div className='h-[350px]'>
              <style>{
                /* css */ `
            :global(.apexcharts-bar-series) {
              clip-path: polygon(0 0, 100% 0, 85% 100%, 0% 100%);
            }
          `
              }</style>
              {isFetching ? (
                <div className='flex h-full items-center justify-center'>
                  <MainLoader />
                </div>
              ) : !data ||
                !data?.length ||
                !data.some(item => item?.step_proceeded_rate !== '0%') ? (
                <div className='flex sm:h-full items-center justify-center'>
                  <NotFound />
                </div>
              ) : (
                <Chart
                  options={options}
                  series={series}
                  type='bar'
                  height={350}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DropOffAnalysisPercentage
