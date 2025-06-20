import dynamic from 'next/dynamic'
import { device_type } from '@/context/analytics-context/types'
import { ApexOptions } from 'apexcharts'
import { Info } from 'lucide-react'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import HeaderWithToggleGroup from '@/components/shared/Header/HeaderWithToggleGroup'
import Link from 'next/link'
import Image from 'next/image'
import { useParams } from 'next/navigation'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip'
import { useIsMobile } from '@/hooks/use-mobile'
import { MainLoader } from '@/components/ui/loading_'
import { NotFound } from '@/components/ui/not-found'

const ApexCharts = dynamic(() => import('react-apexcharts'), { ssr: false })

interface ClickStreamProps {
  data: {
    'click-stream': Array<{
      label: string
      'click-dimension': Array<{
        clickX: number
        clickY: number
      }>
      'click-count': number
    }>
  }
  title?: string
  isFetching?: boolean
  pageName?: string
}

const ClickStreamDataDetailsGraph = ({
  data,
  title,
  isFetching,
  pageName
}: ClickStreamProps) => {
  const params = useParams()
  const isMobile = useIsMobile()
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { filters } = analyticsState.analytics.clickStream
  const hasData = data['click-stream']?.some(
    item => item['click-dimension']?.length > 0 && item['click-count'] > 0
  )
  const numSections = data['click-stream']?.length || 0
  const sectionWidth = hasData ? 100 / numSections : 0
  const gapFraction = 0.09
  const effectiveSectionWidth = sectionWidth * (1 - gapFraction)

  // Transform data for graph
  const series = hasData
    ? data['click-stream']?.map((section, index) => ({
        name: section.label,
        data: section['click-dimension'].map(
          (point: { clickX: number; clickY: number }) => ({
            x:
              index * sectionWidth +
              point.clickX * (effectiveSectionWidth / 100),
            y: 100 * (gapFraction / 2) + point.clickY * (1 - gapFraction)
          })
        )
      }))
    : []

  const sections = data['click-stream']?.map(section => section.label) || []
  const sectionColors = [
    '#FFF9F2',
    '#F5F8FF',
    '#FFFBFA',
    '#F4FFFC',
    '#FFF4F8',
    '#FBF8FF',
    '#FFF9F2'
  ].slice(0, numSections)

  const options: ApexOptions = {
    chart: {
      type: 'scatter',
      background: 'transparent',
      toolbar: { show: false },
      animations: { enabled: true, speed: 800 },
      zoom: { enabled: false },
      selection: { enabled: false }
    },
    grid: { show: false },
    markers: {
      size: pageName === 'Analytics' ? 3 : 4,
      colors: ['#9B56FE'],
      strokeWidth: 0,
      hover: { size: pageName === 'Analytics' ? 5 : 6 }
    },
    xaxis: {
      tickAmount: 7,
      min: 0,
      max: 100,
      labels: { show: false },
      axisBorder: { show: false },
      axisTicks: { show: false },
      tooltip: { enabled: false },
      crosshairs: { show: false }
    },
    yaxis: {
      tickAmount: 7,
      min: 0,
      max: 100,
      labels: { show: false }
    },
    tooltip: {
      shared: false,
      intersect: false,
      followCursor: false,
      y: { formatter: () => '' },
      // custom: ({ seriesIndex  , dataPointIndex ,}: { seriesIndex: number , dataPointIndex: number }) => {
      custom: ({ seriesIndex }: { seriesIndex: number }) => {
        const section = data['click-stream'][seriesIndex]
        return pageName === 'Analytics'
          ? `
          <div class="px-3 min-w-[200px] py-2 space-y-1 bg-white shadow-lg rounded">
            <div class="font-normal space-x-2 flex items-center"><div class="w-3 h-3 rounded-full" style="background-color: #F68601"></div><div>${section.label}</div></div>
            <div class="text-sm text-black space-x-1 flex items-center"> <div class="font-semibold">${section['click-count']}</div><div>clicks</div></div>
          </div>
        `
          : `
          <div class="px-4 py-3 min-w-[200px] space-y-1 bg-white shadow-lg rounded">
            <div class="font-medium">${section?.label}</div>
            <div class="text-sm text-gray-600 space-x-2 flex items-center"><div class="w-3 h-3 bg-[#9B56FE] rounded-full"></div> <div>Click rate:</div> <div class="font-semibold">${section['click-count']} clicks</div></div>
          </div>
        `
      }
    },
    legend: { show: false }
  }

  const handleFilterChange = (device_type: device_type) => {
    analyticsDispatch({
      type: 'UPDATE_FILTERS',
      payload: { graphType: 'clickStream', filters: { device_type } }
    })
  }

  const getExploreLink = () => {
    return `/subaccount/${params.subaccountId}/landings/${params.landingId}/analytics/click-stream`
  }

  return (
    <div className='rounded-lg border border-slate-200 bg-white p-5 shadow-sm'>
      {pageName === 'Analytics' ? (
        <div className='border-slate-250 mb-4 flex items-center gap-2 border-b pb-4'>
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
                      Monitor click patterns to optimize CTAs, interactions, and
                      overall site engagement.
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <div>
              <Link
                href={getExploreLink()}
                className='rounded-md px-4 py-2 text-blue-600 hover:bg-blue-50'
              >
                Explore
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <h3 className='mb-4 border-b border-slate-200 pb-4 font-semibold text-slate-700'>
          {title}
        </h3>
      )}

      <HeaderWithToggleGroup
        deviceType={filters.device_type as device_type}
        onDeviceChange={handleFilterChange}
        // isLoading={isFetching}
      />

      <div className='h-[400px] w-full'>
        <div className='relative h-[calc(100%-4rem)]'>
          {isFetching ? (
            <div className='flex h-full w-full items-center justify-center'>
              <MainLoader />
            </div>
          ) : !data['click-stream']?.some(
              item =>
                item['click-dimension']?.length > 0 && item['click-count'] > 0
            ) ? (
            <div className='flex sm:h-full w-full items-center justify-center'>
              <NotFound />
            </div>
          ) : (
            <>
              <div className='absolute inset-0 flex'>
                {sectionColors.map((color, index) => (
                  <div
                    key={index}
                    className='flex-1'
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              <div className='relative z-10 h-full'>
                <ApexCharts
                  options={options}
                  series={series}
                  type='scatter'
                  height='100%'
                />
              </div>
              <div className='absolute -bottom-[35px] left-0 right-0 flex w-full'>
                {sections.map(section => (
                  <div
                    key={section}
                    className='flex-1 px-2 text-center text-sm font-semibold text-gray-600'
                    style={{ width: `${sectionWidth}%` }}
                  >
                    {section}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default ClickStreamDataDetailsGraph
