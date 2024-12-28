import React from 'react'
import ApexCharts from 'react-apexcharts'
import { Loader, Monitor, Smartphone, Tablet } from 'lucide-react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { ApexOptions } from 'apexcharts'

interface ScrollDepthGraphProps {
  isFetching?: boolean
  IsAiPredictionPart?: boolean
  apexChartData: {
    series: {
      name: string
      data: number[]
    }[]
    options: ApexOptions // Use ApexOptions for flexible options
  }
  cumulativeData?: {
    mobile?: string
    tablet?: string
    desktop?: string
  }
}

const ScrollDepthGraph: React.FC<ScrollDepthGraphProps> = ({
  IsAiPredictionPart = false,
  apexChartData,
  isFetching,
  cumulativeData
}) => {
  const hasData = apexChartData.series.some(series =>
    series.data.some(value => value > 0)
  )
  return (
    <div
      className={`${IsAiPredictionPart ? 'rounded-b-md' : 'rounded-md'} border border-slate-200 bg-white p-4 shadow-sm`}
    >
      {/* Header Section */}
      {!IsAiPredictionPart && (
        <div className='border-slate-250 -mx-4 mb-4 flex items-center gap-2 border-b px-4 pb-4'>
          <div className='flex w-full items-center justify-between'>
            <div className='flex items-center'>
              <h3 className='font-semibold capitalize text-slate-700'>
                Scroll Depth
              </h3>
            </div>
          </div>
        </div>
      )}

      {/* Toggle Group Section */}
      <div className='mb-4'>
        <ToggleGroup
          value='desktop'
          onValueChange={value => console.log(value)} // Replace with actual handler
          className='block w-fit rounded-md border *:rounded-md'
          type='single'
          disabled={true}
        >
          <ToggleGroupItem value='desktop'>
            <Monitor />
          </ToggleGroupItem>
          <ToggleGroupItem value='tablet'>
            <Tablet />
          </ToggleGroupItem>
          <ToggleGroupItem value='mobile'>
            <Smartphone />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      {/* Chart Section */}
      <div className='aspect-video w-full'>
        {isFetching ? (
          <div className='flex h-full w-full items-center justify-center'>
            <Loader className='animate-spin' />
          </div>
        ) : !hasData ? (
          <div className='flex h-full w-full items-center justify-center'>
            <p className='text-center text-gray-500'>No data available</p>
          </div>
        ) : (
          <ApexCharts
            options={apexChartData.options}
            series={apexChartData.series}
            type='bar'
            height='100%'
          />
        )}
      </div>

      {/* Legend Section */}
      {hasData && !isFetching && cumulativeData && (
        <div className='mt-4 flex justify-center text-sm text-slate-600'>
          <span className='mr-4 flex items-center'>
            <span className='mr-2 inline-block h-3 w-3 rounded-full bg-[#2E6CFF]'></span>
            Mobile ({cumulativeData?.mobile || '0%'})
          </span>
          <span className='mr-4 flex items-center'>
            <span className='mr-2 inline-block h-3 w-3 rounded-full bg-[#54AA19]'></span>
            Tablet ({cumulativeData?.tablet || '0%'})
          </span>
          <span className='flex items-center'>
            <span className='mr-2 inline-block h-3 w-3 rounded-full bg-[#9B56FE]'></span>
            Desktop ({cumulativeData?.desktop || '0%'})
          </span>
        </div>
      )}
    </div>
  )
}

export default ScrollDepthGraph
