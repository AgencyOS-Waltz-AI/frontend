import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import {
  device_type,
  formatUserBehaviorAnalysis
} from '@/context/analytics-context/types'
import { Info, Loader, Monitor, Smartphone, Tablet } from 'lucide-react'
import React from 'react'
import { Doughnut } from 'react-chartjs-2'

const UserBehaviourAnalysisGraph = () => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { filters, isFetching, userBehaviourAnalysisData } =
    analyticsState.analytics.userBehaviourAnalysis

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
    <div className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
      <div className='border-slate-250 -mx-4 mb-4 flex items-center gap-2 border-b px-4 pb-4'>
        <div className='flex w-full items-center justify-between'>
          <div className='flex items-center'>
            <div className='mr-2 flex items-center gap-2'>
              <h3 className='font-semibold capitalize text-slate-700'>
                User Behaviour Analysis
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
          <Doughnut data={chartData} options={options} />
        )}
      </div>
    </div>
  )
}

export default UserBehaviourAnalysisGraph
