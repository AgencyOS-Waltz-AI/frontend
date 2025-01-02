import React from 'react'
import Chart from 'react-apexcharts'
import { ApexOptions } from 'apexcharts'
import { Loader, Monitor, Smartphone, Tablet } from 'lucide-react'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import {
  device_type,
  DropOffPercentageStep
} from '@/context/analytics-context/types'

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

  const handleFilterChange = (value: device_type) => {
    analyticsDispatch({
      type: 'UPDATE_FILTERS',
      payload: {
        graphType: analyticsType,
        filters: { device_type: value }
      }
    })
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
      categories: data?.map(item => item.label) ?? [],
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
          x: item.label,
          y: parseFloat(item.step_proceeded_rate.replace('%', '')),
          fillColor: chartColors[index]
        })) ?? []
    }
  ]

  return (
    <div className='rounded-lg border border-slate-200 bg-white p-6 shadow-sm'>
      <div className='mb-6 flex flex-col'>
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

      <div className='relative'>
        <div className='flex justify-between px-8'>
          {data?.map((item, index) => (
            <div key={index} className='mb-8 flex flex-col items-center gap-2'>
              <span className='text-xl font-bold text-gray-800'>
                {item.step_proceeded_rate}
              </span>
              <span className='text-sm font-medium text-gray-600'>
                {item.label}
              </span>
            </div>
          ))}
        </div>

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
              <Loader className='animate-spin' />
            </div>
          ) : !data?.length ? (
            <div className='flex h-full items-center justify-center'>
              <p className='text-center text-gray-500'>No data available</p>
            </div>
          ) : (
            <Chart options={options} series={series} type='bar' height={350} />
          )}
        </div>
      </div>
    </div>
  )
}

export default DropOffAnalysisPercentage
