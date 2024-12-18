'use client'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { Info, Loader, Monitor, Smartphone, Tablet } from 'lucide-react'
import dynamic from 'next/dynamic'
import React from 'react'
import {
  device_type,
  formatSpeedperformanceData
} from '@/context/analytics-context/types'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { ApexOptions } from 'apexcharts'

// Dynamically import ApexCharts to avoid SSR issues
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false })

interface SpeedPerformanceProps {
  avg_page_load: boolean
  avg_server_respnse: boolean
  title: string
}

const SpeedPerformanceBarGraph = ({
  avg_page_load,
  avg_server_respnse,
  title
}: SpeedPerformanceProps) => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { isFetching, filters, cumulativeData } =
    analyticsState.analytics.speed_performance

  const handleFilterChange = (device_type: device_type) => {
    analyticsDispatch({
      type: 'UPDATE_FILTERS',
      payload: {
        graphType: 'speed_performance',
        filters: { device_type }
      }
    })
  }

  // Get formatted data using our helper function
  const { series, options } = formatSpeedperformanceData(
    analyticsState.analytics.speed_performance,
    avg_page_load,
    avg_server_respnse
  )

  // Add the threshold lines to match Figma design
  const customOptions: ApexOptions = {
    ...options,
    annotations: {
      yaxis: [
        {
          y: 1.5,
          borderColor: '#54AA19',
          label: {
            text: 'Good',
            style: {
              color: '#54AA19',
              background: 'transparent'
            }
          },
          strokeDashArray: 5
        },
        {
          y: 3.5,
          borderColor: '#FAD801',
          label: {
            text: 'Average',
            style: {
              color: '#FAD801',
              background: 'transparent'
            }
          },
          strokeDashArray: 5
        },
        {
          y: 4.0,
          borderColor: '#FF5C39',
          label: {
            text: 'Bad',
            style: {
              color: '#FF5C39',
              background: 'transparent'
            }
          },
          strokeDashArray: 5
        }
      ]
    },
    grid: {
      ...options.grid,
      borderColor: '#E5E7EB',
      strokeDashArray: 4,
      position: 'back'
    },
    chart: {
      ...options.chart,
      background: '#FFFFFF',
      fontFamily: 'Inter, sans-serif',
      toolbar: {
        show: false
      }
    },
    theme: {
      mode: 'light' as const
    }
  } as ApexOptions

  return (
    <div className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
      <div className='border-slate-250 -mx-4 mb-4 flex items-center gap-2 border-b px-4 pb-4'>
        <div className='flex w-full items-center justify-between'>
          <div className='flex items-center gap-2'>
            <h3 className='font-semibold capitalize text-slate-700'>{title}</h3>
            <Info className='h-4 w-4 text-slate-500' />
          </div>
        </div>
      </div>

      <div className='mb-4'>
        <ToggleGroup
          value={filters.device_type}
          onValueChange={(value: device_type) => handleFilterChange(value)}
          className='block w-fit rounded-none border *:rounded-none'
          type='single'
          disabled={isFetching}
        >
          <ToggleGroupItem value={device_type.desktop}>
            <Monitor className='h-4 w-4' />
          </ToggleGroupItem>
          <ToggleGroupItem value={device_type.tab}>
            <Tablet className='h-4 w-4' />
          </ToggleGroupItem>
          <ToggleGroupItem value={device_type.mobile}>
            <Smartphone className='h-4 w-4' />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      <div className='aspect-video w-full'>
        {isFetching ? (
          <div className='flex h-full w-full items-center justify-center'>
            <Loader className='animate-spin' />
          </div>
        ) : (
          <div>
            <Chart
              options={customOptions}
              series={series}
              type='bar'
              height={350}
            />
            {avg_page_load && (
              <div className='mt-4 flex items-center justify-center gap-6 text-sm'>
                <div className='flex items-center gap-2'>
                  <span className='h-3 w-3 rounded-full bg-[#1DB118]' />
                  <span className='text-xs text-[#010101]'>
                    {cumulativeData?.good_page_load_time || '<2s'}
                  </span>
                </div>
                <div className='flex items-center gap-2'>
                  <span className='h-3 w-3 rounded-full bg-[#FFDE2E]' />
                  <span className='text-xs text-[#010101]'>
                    {cumulativeData?.average_page_load_time || '2-4s'}
                  </span>
                </div>
                <div className='flex items-center gap-2'>
                  <span className='h-3 w-3 rounded-full bg-[#FF542E]' />
                  <span className='text-xs text-[#010101]'>
                    {cumulativeData?.bad_page_load_time || '>4s'}
                  </span>
                </div>
              </div>
            )}
            {avg_server_respnse && (
              <div className='mt-4 flex items-center justify-center gap-6 text-sm'>
                <div className='flex items-center gap-2'>
                  <span className='h-3 w-3 rounded-full bg-[#1DB118]' />
                  <span className='text-xs text-[#010101]'>
                    {cumulativeData?.good_server_time || '<2s'}
                  </span>
                </div>
                <div className='flex items-center gap-2'>
                  <span className='h-3 w-3 rounded-full bg-[#FFDE2E]' />
                  <span className='text-xs text-[#010101]'>
                    {cumulativeData?.average_server_time || '2-4s'}
                  </span>
                </div>
                <div className='flex items-center gap-2'>
                  <span className='h-3 w-3 rounded-full bg-[#FF542E]' />
                  <span className='text-xs text-[#010101]'>
                    {cumulativeData?.bad_server_time || '>4s'}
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
