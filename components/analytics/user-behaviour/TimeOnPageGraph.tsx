import React from 'react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { device_type } from '@/context/analytics-context/types'
import { Monitor, Smartphone, Tablet, Loader } from 'lucide-react'
import ReactApexChart from 'react-apexcharts'
import { ApexOptions } from 'apexcharts'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'

const TimeOnPageGraph = () => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { filters, userBehaviourTimeOnPageData, isFetching } =
    analyticsState.analytics.userBehaviourAnalysisTimeOnPage

  const handleFilterChange = (device_type: device_type) => {
    analyticsDispatch({
      type: 'UPDATE_FILTERS',
      payload: {
        graphType: 'userBehaviourAnalysisTimeOnPage',
        filters: { device_type }
      }
    })
  }

  // Convert data for ApexChart
  const apexChartData = {
    series: userBehaviourTimeOnPageData?.map(item =>
      parseFloat(Object.values(item)[0].replace('%', ''))
    ),
    options: {
      chart: {
        type: 'donut',
        height: 300
      },
      labels: userBehaviourTimeOnPageData?.map(item => Object.keys(item)[0]),
      colors: ['#9B56FE', '#54AA19', '#2E6CFF'], // Keep existing colors
      plotOptions: {
        pie: {
          donut: {
            size: '65%',
            labels: {
              show: false
            }
          }
        }
      },
      legend: {
        show: false // Hide legend
      },
      dataLabels: {
        enabled: false // Hide data labels
      },
      tooltip: {
        enabled: true,
        theme: 'light'
      }
    } as ApexOptions
  }

  return (
    <div className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
      {/* Header Section */}
      <div className='border-slate-250 -mx-4 mb-4 flex items-center gap-2 border-b px-4 pb-4'>
        <div className='flex w-full items-center justify-between'>
          <div className='flex items-center'>
            <h3 className='font-semibold capitalize text-slate-700'>
              Time on Page
            </h3>
          </div>
        </div>
      </div>

      {/* Toggle Group Section */}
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

      {/* ApexChart Section */}
      <div className='flex flex-col items-center'>
        <div className='relative h-[300px] w-full max-w-[300px]'>
          {isFetching ? (
            <div className='flex h-full w-full items-center justify-center'>
              <Loader className='animate-spin' />
            </div>
          ) : !userBehaviourTimeOnPageData?.length ? (
            <div className='flex h-full w-full items-center justify-center'>
              <p className='text-center text-gray-500'>No data available</p>
            </div>
          ) : (
            <ReactApexChart
              options={apexChartData.options}
              series={apexChartData.series}
              type='donut'
              height={300}
            />
          )}
        </div>
      </div>

      {/* Time-on-Page Distribution Section */}
      {userBehaviourTimeOnPageData &&
        !isFetching &&
        userBehaviourTimeOnPageData.length > 0 && (
          <div className='mt-4'>
            <h4 className='mb-2 font-semibold text-slate-700'>
              Time-on-Page Distribution
            </h4>
            <ul className='text-sm text-slate-600'>
              {userBehaviourTimeOnPageData.map((item, index) => {
                const label = Object.keys(item)[0]
                const value = Object.values(item)[0]
                const colors = ['bg-purple-500', 'bg-green-500', 'bg-blue-500']
                const borderColors = [
                  'border-purple-500',
                  'border-green-500',
                  'border-blue-500'
                ]
                const textColors = [
                  'text-purple-500',
                  'text-green-500',
                  'text-blue-500'
                ]

                return (
                  <li
                    key={label}
                    className='mb-2 flex items-center justify-between border-b pb-2 last:border-b-0'
                  >
                    <span className='flex items-center'>
                      <span
                        className={`mr-2 inline-block h-3 w-3 rounded-full ${colors[index % 3]}`}
                      ></span>
                      {label}
                    </span>
                    <span
                      className={`flex items-center justify-center rounded-full border px-3 py-1 text-xs font-medium ${borderColors[index % 3]} ${textColors[index % 3]}`}
                    >
                      {value}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        )}
    </div>
  )
}

export default TimeOnPageGraph
