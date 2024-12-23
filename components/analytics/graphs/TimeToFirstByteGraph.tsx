'use client'
import { Loader, Monitor, Smartphone, Tablet } from 'lucide-react'
import dynamic from 'next/dynamic'
import React from 'react'
import { DatewiseData, device_type } from '@/context/analytics-context/types'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { ApexOptions } from 'apexcharts'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false })

interface TimeToFirstByteGraphProps {
  datewiseData: DatewiseData[]
  title?: string
  showExploreButton?: boolean
  isFetching?: boolean
}

const TimeToFirstByteGraph = ({
  datewiseData,
  title = 'Time to First Byte (TTFB)',
  isFetching = false
}: TimeToFirstByteGraphProps) => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { filters } = analyticsState.analytics.speed_performance

  const categories = datewiseData.map(data => {
    if (filters.period === 'last 7 days') {
      // Convert date string to day name
      const date = new Date(data.date)
      return date.toLocaleDateString('en-US', { weekday: 'short' }) // Returns: Mon, Tue, etc.
    }
    return data.date // Keep original date format for other periods
  })

  const networkTimes = datewiseData.map(item => item.avg_time_network)

  const options: ApexOptions = {
    chart: {
      type: 'area' as const,
      toolbar: {
        show: false
      }
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      curve: 'smooth' as const,
      width: 2
    },
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.8,
        opacityTo: 0,
        stops: [0, 100],
        colorStops: [
          {
            offset: 0,
            color: '#7161D2',
            opacity: 0.8
          },
          {
            offset: 100,
            color: '#7161D2',
            opacity: 0
          }
        ]
      }
    },
    colors: ['#7161D2'],
    xaxis: {
      categories: categories,
      labels: {
        style: {
          colors: '#64748B',
          fontSize: '12px'
        }
      }
    },
    yaxis: {
      title: {
        text: 'Average Load Time',
        style: {
          fontSize: '14px',
          fontWeight: 400
        }
      },
      labels: {
        formatter: (value: number) => `${value.toFixed(1)}s`,
        style: {
          colors: '#64748B',
          fontSize: '12px'
        }
      }
    },
    tooltip: {
      y: {
        formatter: (value: number) => `${value.toFixed(2)}s`
      }
    }
  }

  const series = [
    {
      name: 'Time to First Byte',
      data: networkTimes
    }
  ]

  const handleFilterChange = (device_type: device_type) => {
    analyticsDispatch({
      type: 'UPDATE_FILTERS',
      payload: {
        graphType: 'speed_performance',
        filters: { device_type }
      }
    })
  }

  return (
    <div className='rounded-lg border border-slate-200 bg-white p-5 shadow-sm'>
      {/* <div className='border-slate-250 -mx-4 mb-4 flex items-center justify-between border-b 
      px-4 pb-4'>
        <div className='flex items-center'>
          <div className='mr-2 flex items-center gap-2'></div> */}

      <h3 className='mb-8 font-semibold text-slate-700'>{title}</h3>

      {/* <div className='mb-4'> */}
      <div className='my-4'>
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
      {/* <div className='aspect-video w-full'> */}
      <div className='h-[400px] w-full'>
        {isFetching ? (
          <div className='flex h-full w-full items-center justify-center'>
            <Loader className='animate-spin' />
          </div>
        ) : (
          <Chart options={options} series={series} type='area' height='100%' />
        )}
      </div>
    </div>
  )
}

export default TimeToFirstByteGraph
