import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import {
  device_type,
  formatUserBehaviorAnalysis
} from '@/context/analytics-context/types'
import { Info, Monitor, Smartphone, Tablet } from 'lucide-react'
import React from 'react'
import { Doughnut } from 'react-chartjs-2'
import Image from 'next/image'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip'
import { useIsMobile } from '@/hooks/use-mobile'
import { MainLoader } from '@/components/ui/loading_'
import { NotFound } from '@/components/ui/not-found'

const UserBehaviourAnalysisGraph = () => {
  const params = useParams()
  const isMobile = useIsMobile()

  const getExploreLink = () => {
    return `/subaccount/${params.subaccountId}/landings/${params.landingId}/analytics/user-behaviour`
  }

  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { filters, isFetching, userBehaviourAnalysisData } =
    analyticsState.analytics.userBehaviourAnalysis

  const hasData = userBehaviourAnalysisData?.length > 0

  const handleFilterChange = (device_type: device_type) => {
    analyticsDispatch({
      type: 'UPDATE_FILTERS',
      payload: {
        graphType: 'userBehaviourAnalysis',
        filters: {
          device_type
        }
      }
    })
  }

  const { chartData, options } = formatUserBehaviorAnalysis(
    userBehaviourAnalysisData
  )

  return (
    <div className='rounded-lg border border-slate-200 bg-white p-5 shadow-sm'>
      <div className='border-slate-250 flex items-center gap-2 border-b pb-4'>
        <div className='flex w-full items-center justify-between'>
          <div className='flex items-center'>
            <div className='mr-2 flex items-center gap-2'>
              <Image
                src='/images/userbehaviourlogo.svg'
                alt='Regional Map Icon'
                width={48}
                height={48}
                className='text-slate-600'
              />
              <h3 className='font-semibold capitalize text-slate-700'>
                User Behaviour Analysis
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
                    Track user navigation paths to identify trends and friction
                    points in their journey.
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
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
            <MainLoader />
          </div>
        ) : hasData ? (
          <Doughnut data={chartData} options={options} />
        ) : (
          <div className='flex sm:h-full w-full items-center justify-center'>
            <NotFound />
          </div>
        )}
      </div>
    </div>
  )
}

export default UserBehaviourAnalysisGraph
