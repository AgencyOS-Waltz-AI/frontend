import React from 'react'
import dynamic from 'next/dynamic'
import { ApexOptions } from 'apexcharts'
import {
  device_type,
  DropOffAnalysisResponse,
  formatDateWiseData
} from '@/context/analytics-context/types'
import { Loader, Monitor, Smartphone, Tablet } from 'lucide-react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false })

interface DropOffRateChartProps {
  data: DropOffAnalysisResponse
  analyticsType: 'dropOffOverTime'
  title: string
}

const DropOffRateChart = ({
  data,
  analyticsType,
  title
}: DropOffRateChartProps) => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { filters, isFetching } = analyticsState.analytics[analyticsType]
  const handleFilterChange = (device_type: device_type) => {
    analyticsDispatch({
      type: 'UPDATE_FILTERS',
      payload: {
        graphType: analyticsType,
        filters: { device_type }
      }
    })
  }
  const transformedData = {
    // dates: data.datewise_data.map(item => item?.day?.slice(0, 3)),
    dates: formatDateWiseData(data.datewise_data, filters.period),
    values: [
      data.datewise_data.map(item =>
        parseFloat(
          item.devices.find(d => d.device_type === 'desktop')?.exit_rate || '0'
        )
      ),
      data.datewise_data.map(item =>
        parseFloat(
          item.devices.find(d => d.device_type === 'smartphone')?.exit_rate ||
            '0'
        )
      ),
      data.datewise_data.map(item =>
        parseFloat(
          item.devices.find(d => d.device_type === 'tablet')?.exit_rate || '0'
        )
      )
    ]
  }

  const options: ApexOptions = {
    chart: {
      type: 'bar' as const,
      stacked: true,
      toolbar: {
        show: false
      }
    },
    legend: {
      show: false
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '55%'
      }
    },
    xaxis: {
      categories: transformedData.dates,
      labels: {
        style: {
          fontSize: '12px',
          fontWeight: 400
        }
      }
    },
    yaxis: {
      labels: {
        formatter: function (value: number) {
          return `$ ${value}k`
        }
      }
    },
    colors: ['#D6E9FF', '#9FBBFF', '#5889FF', '#2A62E8', '#193B8C'],

    dataLabels: {
      enabled: false
    }
  }

  return (
    <div className='rounded-lg border border-slate-200 bg-white p-5 pb-8 shadow-sm'>
      <div className='border-slate-250 -mx-4 mb-4 flex items-center gap-2 border-b px-4 pb-4'>
        <div className='flex w-full items-center justify-between'>
          <div className='flex items-center'>
            <h3 className='font-semibold capitalize text-slate-700'>{title}</h3>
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

      <div className='w-full'>
        <div className='relative h-[calc(100%-4rem)]'>
          {isFetching ? (
            <div className='flex h-[350px] w-full items-center justify-center'>
              <Loader className='animate-spin' />
            </div>
          ) : (
            <>
              <div className='relative z-10 h-full'>
                <Chart
                  options={options}
                  series={[
                    { name: 'Desktop', data: transformedData.values[0] },
                    { name: 'Mobile', data: transformedData.values[1] },
                    { name: 'Tablet', data: transformedData.values[2] }
                  ]}
                  type='bar'
                  height={350}
                />
              </div>
              <div className='mt-4 flex items-center justify-center gap-6'>
                <div className='flex items-center gap-2'>
                  <div className='h-2.5 w-2.5 rounded-full bg-[#D6E9FF]' />
                  <span className='text-sm font-medium text-gray-700'>
                    Desktop
                  </span>
                  <span className='ml-1 rounded-full bg-gray-100 px-2 py-0.5 text-sm text-blue-600'>
                    {
                      data.drop_off_by_devices.find(
                        d => d.device_type === 'desktop'
                      )?.data.exit_rate
                    }
                  </span>
                </div>

                <div className='flex items-center gap-2'>
                  <div className='h-2.5 w-2.5 rounded-full bg-[#9FBBFF]' />
                  <span className='text-sm font-medium text-gray-700'>
                    Mobile
                  </span>
                  <span className='ml-1 rounded-full bg-gray-100 px-2 py-0.5 text-sm text-blue-600'>
                    {
                      data.drop_off_by_devices.find(
                        d => d.device_type === 'smartphone'
                      )?.data.exit_rate
                    }
                  </span>
                </div>

                <div className='flex items-center gap-2'>
                  <div className='h-2.5 w-2.5 rounded-full bg-[#5889FF]' />
                  <span className='text-sm font-medium text-gray-700'>
                    Tablet
                  </span>
                  <span className='ml-1 rounded-full bg-gray-100 px-2 py-0.5 text-sm text-blue-600'>
                    {
                      data.drop_off_by_devices.find(
                        d => d.device_type === 'tablet'
                      )?.data.exit_rate
                    }
                  </span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default DropOffRateChart
