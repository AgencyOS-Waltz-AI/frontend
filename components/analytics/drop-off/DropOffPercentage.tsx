import React from 'react'
import { Loader, Monitor, Smartphone, Tablet } from 'lucide-react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { DropOffPercentageStep } from '@/context/analytics-context/types'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { device_type } from '@/context/analytics-context/types'

interface DropOffAnalysisPercentageProps {
  analyticsType: 'dropOffPercentage'
  data: DropOffPercentageStep[] | null
  title: string
}

const DropOffAnalysisPercentage = ({
  analyticsType,
  data,
  title
}: DropOffAnalysisPercentageProps) => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { filters, isFetching } = analyticsState.analytics[analyticsType]
  const colors = [
    '#D6E9FF',
    '#9FBBFF',
    '#5889FF',
    '#2A62E8',
    '#193B8C',
    '#142C66'
  ]

  const handleFilterChange = (device_type: device_type) => {
    analyticsDispatch({
      type: 'UPDATE_FILTERS',
      payload: {
        graphType: analyticsType,
        filters: { device_type }
      }
    })
  }

  const getPercentageValue = (percentStr: string) => {
    return parseFloat(percentStr.replace('%', '')) || 0
  }

  return (
    <div className='rounded-lg border border-slate-200 bg-white p-6 shadow-sm'>
      <div className='mb-6 flex flex-col'>
        {/* <h3 className='text-lg font-semibold'>{title}</h3> */}
        <div className='border-slate-250 -mx-4 mb-4 flex items-center gap-2 border-b px-4 pb-4'>
          <div className='flex w-full items-center justify-between'>
            <div className='flex items-center'>
              <h3 className='font-semibold capitalize text-slate-700'>
                {title}
              </h3>
            </div>
          </div>
        </div>


        <div className='mb-4'>
          <ToggleGroup
            value={filters.device_type}
            onValueChange={(value: device_type) => handleFilterChange(value)}
            className='block w-fit rounded-md border'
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
      </div>

      <div className='relative mt-12 h-[300px]'>
        <div className='flex h-full'>
          {isFetching ? (
            <div className='flex h-full w-full items-center justify-center'>
              <Loader className='animate-spin' />
            </div>
          ) : !data?.length ? (
            <div className='flex h-full w-full items-center justify-center'>
              <p className='text-center text-gray-500'>No data available</p>
            </div>
          ) : (
            data.map((step, index) => {
              const percentValue = getPercentageValue(step.step_proceeded_rate)
              const barHeight = percentValue === 0 ? 0 : `${percentValue}%`

              return (
                <div key={step.label} className='relative flex-1'>
                  <div className='absolute left-1/2 top-0 z-10 -translate-x-1/2 text-center'>
                    <div className='text-2xl font-bold'>
                      {step.step_proceeded_rate}
                    </div>
                    <div className='text-sm text-gray-600'>{step.label}</div>
                  </div>

                  <div
                    className='absolute bottom-0 w-full transition-all'
                    style={{
                      height: barHeight,
                      background: colors[index],
                      opacity: percentValue === 0 ? 0.3 : 1,
                      clipPath:
                        index === data.length - 1
                          ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)'
                          : `path('M 0,0 
                            L 100,0 
                            L 100,100 
                            Q 50,100 0,100
                            Z')`
                    }}
                  />
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}

export default DropOffAnalysisPercentage
