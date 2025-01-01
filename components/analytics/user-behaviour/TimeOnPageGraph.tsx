import React from 'react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import {  device_type } from '@/context/analytics-context/types'
import { Monitor, Smartphone, Tablet, Loader } from 'lucide-react'
import ReactApexChart from 'react-apexcharts'
import { ApexOptions } from 'apexcharts'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { ResponseUserBehaviourTimeOnPage } from '@/lib/services'

interface TimeOnPageGraphProps {
  data: ResponseUserBehaviourTimeOnPage;
  analyticsType: 'dropOffByVisitorType' | 'dropOffByTrafficType' | 'userBehaviourAnalysisTimeOnPage';
  title: string;
  totalExitCount?: number;
  distributionTitle?: string;
}

const TimeOnPageGraph = ({
  data,
  analyticsType,
  title,
  totalExitCount,
  distributionTitle
}: TimeOnPageGraphProps) => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { filters, isFetching } =
    analyticsState.analytics[analyticsType]
  const handleFilterChange = (device_type: device_type) => {
    analyticsDispatch({
      type: 'UPDATE_FILTERS',   
      payload: {
        graphType: analyticsType,
        filters: { device_type }
      }
    })
  }

  const capitalizedData = data.map(item => {
    const key = Object.keys(item)[0];
    return {
      [key.charAt(0).toUpperCase() + key.slice(1)]: item[key]
    };
  });

  // Convert data for ApexChart
  const apexChartData = {
    series: capitalizedData?.map(item =>
      parseFloat(Object.values(item)[0].replace('%', ''))
    ),
    options: {
      chart: {
        type: 'donut',
        height: 300
      },
      labels: capitalizedData?.map(item => Object.keys(item)[0]),
      colors: ['#9B56FE', '#54AA19', '#2E6CFF'], // Keep existing colors
      plotOptions: {
        pie: {
          donut: {
            size: '65%',
            labels: {
              show: true,
              total: {
                show: totalExitCount ? true : false,
                showAlways: totalExitCount ? true : false,
                label: 'Total',
                fontSize: '14px',
                fontWeight: 600,
                color: '#373d3f',
                formatter: function() {
                  return `${totalExitCount?.toLocaleString() || '0'}`
                }
              }
            }
          }
        }
      },
      legend: {
        show: false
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
              {title}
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
          ) : !data?.length ? (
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
      {data &&
        !isFetching &&
        data.length > 0 && (
          <div className='mt-4'>
            {distributionTitle && (
              <h4 className='mb-2 font-semibold text-slate-700'>
                {distributionTitle}
              </h4>
            )}
            <ul className='text-sm text-slate-600'>
              {capitalizedData.map((item, index) => {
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
