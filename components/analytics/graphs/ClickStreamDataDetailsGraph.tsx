import dynamic from 'next/dynamic'
import { device_type } from '@/context/analytics-context/types'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { ApexOptions } from 'apexcharts'
import { Loader, Monitor, Smartphone, Tablet } from 'lucide-react'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'

const ApexCharts = dynamic(() => import('react-apexcharts'), { ssr: false })

interface ClickStreamProps {
  data: {
    'click-stream': Array<{
      label: string
      'click-dimension': Array<{
        clickX: number
        clickY: number
      }>
      'click-count': number
    }>
  }
  title?: string
  isFetching?: boolean
}

const ClickStreamDataDetailsGraph = ({
  data,
  title,
  isFetching
}: ClickStreamProps) => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { filters } = analyticsState.analytics.clickStream
  const hasData = data['click-stream']?.some(
    item => item['click-dimension']?.length > 0 && item['click-count'] > 0
  )
  const numSections = data['click-stream']?.length || 0
  const sectionWidth = hasData ? 100 / numSections : 0

  // Transform data for graph
  const series = hasData
    ? data['click-stream']?.map((section, index) => ({
        name: section.label,
        data: section['click-dimension'].map(
          (point: { clickX: number; clickY: number }) => ({
            x: index * sectionWidth + point.clickX * (sectionWidth / 100),
            y: point.clickY
          })
        )
      }))
    : []

  const sections = data['click-stream']?.map(section => section.label) || []
  const sectionColors = [
    '#FFF9F2',
    '#F5F8FF',
    '#FFFBFA',
    '#F4FFFC',
    '#FFF4F8',
    '#FBF8FF',
    '#FFF9F2'
  ].slice(0, numSections)

  const options: ApexOptions = {
    chart: {
      type: 'scatter',
      background: 'transparent',
      toolbar: { show: false },
      animations: { enabled: true, speed: 800 },
      zoom: { enabled: false },
      selection: { enabled: false }
    },
    grid: { show: false },
    markers: {
      size: 6,
      colors: ['#9B56FE'],
      strokeWidth: 0,
      hover: { size: 8 }
    },
    xaxis: {
      tickAmount: 7,
      min: 0,
      max: 100,
      labels: { show: false },
      axisBorder: { show: false },
      axisTicks: { show: false }
    },
    yaxis: {
      tickAmount: 7,
      min: 0,
      max: 100,
      labels: { show: false }
    },
    tooltip: {
      custom: ({ seriesIndex }: { seriesIndex: number }) => {
        const section = data['click-stream'][seriesIndex]
        return `
          <div class="px-3 py-2 bg-white shadow-lg rounded">
            <div class="font-medium">${section.label}</div>
            <div class="text-sm text-gray-600">Click count: ${section['click-count']}</div>
          </div>
        `
      }
    },
    legend: { show: false }
  }

  const handleFilterChange = (device_type: device_type) => {
    analyticsDispatch({
      type: 'UPDATE_FILTERS',
      payload: { graphType: 'clickStream', filters: { device_type } }
    })
  }

  return (
    <div className='rounded-lg border border-slate-200 bg-white p-5 shadow-sm'>
      <h3 className='mb-8 font-semibold text-slate-700'>{title}</h3>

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

      <div className='h-[500px] w-full'>
        <div className='relative h-[calc(100%-4rem)]'>
          {isFetching ? (
            <div className='flex h-full w-full items-center justify-center'>
              <Loader className='animate-spin' />
            </div>
          ) : !data['click-stream']?.some(
              item =>
                item['click-dimension']?.length > 0 && item['click-count'] > 0
            ) ? (
            <div className='flex h-full w-full items-center justify-center'>
              <p className='text-center text-gray-500'>No data available</p>
            </div>
          ) : (
            <>
              <div className='absolute inset-0 flex'>
                {sectionColors.map((color, index) => (
                  <div
                    key={index}
                    className='flex-1'
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              <div className='relative z-10 h-full'>
                <ApexCharts
                  options={options}
                  series={series}
                  type='scatter'
                  height='100%'
                />
              </div>
              <div className='absolute -bottom-[70px] left-0 right-0 flex w-full'>
                {sections.map(section => (
                  <div
                    key={section}
                    className='flex-1 px-2 text-center text-sm text-gray-600'
                    style={{ width: `${sectionWidth}%` }}
                  >
                    {section}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default ClickStreamDataDetailsGraph
