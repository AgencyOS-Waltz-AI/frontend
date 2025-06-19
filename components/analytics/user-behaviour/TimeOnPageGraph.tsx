'use client'
import React from 'react'
import { device_type } from '@/context/analytics-context/types'
import { Loader } from 'lucide-react'
import dynamic from 'next/dynamic'
import { ApexOptions } from 'apexcharts'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { ResponseUserBehaviourTimeOnPage } from '@/lib/services'
import HeaderWithToggleGroup from '@/components/shared/Header/HeaderWithToggleGroup'
import { NotFound } from '@/components/ui/not-found'
import { MainLoader } from '@/components/ui/loading_'

const ReactApexChart = dynamic(() => import('react-apexcharts'), {
  ssr: false,
  loading: () => <Loader className='animate-spin' />
})

interface TimeOnPageGraphProps {
  data: ResponseUserBehaviourTimeOnPage
  analyticsType:
    | 'dropOffByVisitorType'
    | 'dropOffByTrafficType'
    | 'userBehaviourAnalysisTimeOnPage'
  title: string
  totalExitCount?: number
  distributionTitle?: string
  onDeviceTypeChange?: (componentType: string, device_type: string) => void

}

interface ChartDataItem {
  label: string
  value: number
  percentage: string
}

const TimeOnPageGraph = React.memo(
  ({
    data,
    analyticsType,
    title,
    totalExitCount,
    distributionTitle,
    onDeviceTypeChange
  }: TimeOnPageGraphProps) => {
    const { analyticsState, analyticsDispatch } = useAnalytics()
    const { filters, isFetching } = analyticsState.analytics[analyticsType]
    // Process data into a consistent format
    const processedData = React.useMemo((): ChartDataItem[] => {
      try {
        if (!Array.isArray(data) || data.length === 0) return []

        return data
          .filter(item => item && typeof item === 'object')
          .map(item => {
            const [key, value] = Object.entries(item)[0] || []
            if (!key || !value) return null

            const numericValue = parseFloat(String(value).replace('%', ''))
            if (isNaN(numericValue)) return null

            return {
              label: key.charAt(0).toUpperCase() + key.slice(1),
              value: numericValue,
              percentage: String(value)
            }
          })
          .filter(
            (item): item is ChartDataItem => item !== null && item.value > 0
          )
      } catch (error) {
        console.error('Error processing data:', error)
        return []
      }
    }, [data])

    // Chart configuration
    const chartConfig = React.useMemo(() => {
      const options: ApexOptions = {
        chart: {
          type: 'donut',
          height: 300
        },
        labels: processedData.map(item => item.label),
        colors: ['#9B56FE', '#54AA19', '#2E6CFF'],
        plotOptions: {
          pie: {
            donut: {
              size: '65%',
              labels: {
                show: true,
                name: {
                  show: true,
                  fontSize: '14px',
                  fontWeight: 400,
                  offsetY: 30,
                  color: '#646363'
                },
                value: {
                  show: true,
                  fontSize: '32px',
                  fontWeight: 700,
                  color: '#010101',
                  offsetY: -10
                },
                total: {
                  // show: Boolean(totalExitCount),
                  // showAlways: Boolean(totalExitCount),
                  show: true,
                  showAlways: true,
                  label: 'Total',
                  fontSize: '14px',
                  fontWeight: 400,
                  color: '#646363',
                  formatter: function () {
                    return (
                      processedData
                        .reduce((sum, item) => sum + item.value, 0)
                        .toFixed(1) + '%'
                    )
                  }
                }
              }
            }
          }
        },
        legend: { show: false },
        dataLabels: { enabled: false },
        tooltip: {
          enabled: true,
          theme: 'light'
        },
        yaxis: {
          show: false,
          min: 0,
          max: 100
        }
      }

      return {
        options,
        series: processedData.map(item => item.value)
      }
    }, [processedData, totalExitCount])

    const handleFilterChange = (device_type: device_type) => {
      analyticsDispatch({
        type: 'UPDATE_FILTERS',
        payload: {
          graphType: analyticsType,
          filters: { device_type }
        }
      })

      onDeviceTypeChange?.(analyticsType, device_type)
    }

    const renderChart = () => {
      return (
        <ReactApexChart
          options={chartConfig.options}
          series={chartConfig.series}
          type='donut'
          height={300}
        />
      )
    }

    const renderDistribution = () => {
      if (!processedData.length) return null

      const colors = {
        bg: ['bg-purple-500', 'bg-green-500', 'bg-blue-500'],
        border: ['border-purple-500', 'border-green-500', 'border-blue-500'],
        text: ['text-purple-500', 'text-green-500', 'text-blue-500']
      }

      return (
        <div className='mt-4'>
          {distributionTitle && (
            <h4 className='mb-2 font-semibold text-slate-700'>
              {distributionTitle}
            </h4>
          )}
          <ul className='text-sm text-slate-600'>
            {processedData.map((item, index) => (
              <li
                key={item.label}
                className='mb-2 flex items-center justify-between border-b pb-2 last:border-b-0'
              >
                <span className='flex items-center'>
                  <span
                    className={`mr-2 inline-block h-3 w-3 rounded-full ${
                      colors.bg[index % 3]
                    }`}
                  />
                  {item.label}
                </span>
                <span
                  className={`flex items-center justify-center rounded-full border px-3 py-1 text-xs font-medium ${
                    colors.border[index % 3]
                  } ${colors.text[index % 3]}`}
                >
                  {item.percentage}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )
    }
    return (
      <div className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
        <div className='border-slate-250 -mx-4 mb-4 flex items-center gap-2 border-b px-4 pb-4'>
          <div className='flex w-full items-center justify-between'>
            <div className='flex items-center'>
              <h3 className='font-semibold capitalize text-slate-700'>
                {title}
              </h3>
            </div>
          </div>
        </div>
        <HeaderWithToggleGroup
          deviceType={filters.device_type as device_type}
          onDeviceChange={handleFilterChange}
          // isLoading={isFetching}
        />
        {isFetching || !data.length ? (
          <div className='aspect-video w-full'>
            <div className='flex h-full w-full items-center justify-center'>
              <MainLoader />
            </div>
          </div>
        ) : processedData.length === 0 ? (
          <div className='aspect-video w-full'>
            <div className='flex aspect-video sm:h-full w-full items-center justify-center'>
              <NotFound />
            </div>
          </div>
        ) : (
          <>
            {/* ApexChart Section */}
            <div className='flex flex-col items-center'>
              <div className='relative h-[300px] w-full max-w-[300px]'>
                {renderChart()}
              </div>
            </div>

            {renderDistribution()}
          </>
        )}
      </div>
    )
  }
)

TimeOnPageGraph.displayName = 'TimeOnPageGraph'

export default TimeOnPageGraph
