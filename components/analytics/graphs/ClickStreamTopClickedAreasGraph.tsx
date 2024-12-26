import dynamic from 'next/dynamic'
import { device_type } from '@/context/analytics-context/types'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { ApexOptions } from 'apexcharts'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { Loader, Monitor, Smartphone, Tablet } from 'lucide-react'
const ApexCharts = dynamic(() => import('react-apexcharts'), { ssr: false })

interface TopClickArea {
  label: string
  type: string
  total_clicks: number
}

interface TopClickedAreasProps {
  data: {
    'top-click-areas': TopClickArea[]
  }
  title?: string
  isFetching?: boolean
}

const TopClickedAreasGraph = ({
  data,
  title = 'Top Click Areas',
  isFetching
}: TopClickedAreasProps) => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { filters } = analyticsState.analytics.clickStream

  // Check if there is valid data
  const hasData = data['top-click-areas']?.some(item => item?.total_clicks > 0)

  // Sort data
  const sortedData = hasData
    ? [...data['top-click-areas']].sort(
        (a, b) => b.total_clicks - a.total_clicks
      )
    : []

  // Transform data to create smooth wave-like sections
  const series = hasData
    ? [
        {
          name: 'Total Clicks',
          data: sortedData.flatMap((area, index) => {
            const sectionStart = (index / sortedData.length) * 100
            const sectionEnd = ((index + 1) / sortedData.length) * 100
            const midPoint = (sectionEnd + sectionStart) / 2

            // Create multiple points for smooth wave effect
            return [
              [sectionStart, area.total_clicks],
              [midPoint - 10, area.total_clicks],
              [
                midPoint,
                index < sortedData.length - 1
                  ? (area.total_clicks + sortedData[index + 1].total_clicks) / 2
                  : area.total_clicks
              ],
              [
                midPoint + 10,
                index < sortedData.length - 1
                  ? sortedData[index + 1].total_clicks
                  : area.total_clicks
              ],
              [
                sectionEnd,
                index < sortedData.length - 1
                  ? sortedData[index + 1].total_clicks
                  : area.total_clicks
              ]
            ]
          })
        }
      ]
    : []

  const options: ApexOptions = {
    chart: {
      type: 'area',
      toolbar: { show: false },
      animations: { enabled: true },
      zoom: { enabled: false },
      selection: { enabled: false },
      stacked: false
    },
    colors: ['#8571F4'],
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 1,
        opacityTo: 0.3,
        stops: [0, 100],
        colorStops: hasData
          ? sortedData.map((_, index) => ({
              offset: index * (100 / sortedData.length),
              color: '#8571F4',
              opacity: 1 - index * 0.2
            }))
          : []
      }
    },
    stroke: { curve: 'smooth', width: 0 },
    dataLabels: { enabled: false },
    xaxis: {
      type: 'numeric',
      min: 0,
      max: 100,
      labels: { show: false },
      axisBorder: { show: false },
      axisTicks: { show: false }
    },
    yaxis: {
      show: false,
      min: 0,
      max: hasData
        ? Math.max(...sortedData.map(area => area.total_clicks)) * 1.1
        : 0
    },
    grid: { show: false },
    tooltip: { enabled: false },
    annotations: {
      xaxis: hasData
        ? sortedData.slice(0, -1).map((_, index) => ({
            x: ((index + 1) / sortedData.length) * 100,
            strokeDashArray: 0,
            borderColor: 'rgba(255, 255, 255, 0.5)',
            label: {
              borderColor: 'transparent',
              text: ''
            }
          }))
        : []
    }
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
          ) : !data['top-click-areas']?.some(item => item?.total_clicks > 0) ? (
            <div className='flex h-[400px] h-full w-full items-center justify-center'>
              <p className='text-center text-gray-500'>No data available</p>
            </div>
          ) : (
            <>
              <div className='flex'>
                {sortedData.map((area, index) => (
                  <div
                    key={area.label}
                    className='relative flex-1 pl-4'
                  >
                    <div className='text-left text-sm text-gray-600'>
                      {area.label}
                    </div>
                    <div className='text-left text-2xl font-semibold text-gray-900'>
                      {area.total_clicks.toLocaleString()}
                    </div>
                    {index < sortedData.length - 1 && (
                      <div className='absolute -top-4 bottom-0 right-0 w-[2px] bg-white/50' />
                    )}
                  </div>
                ))}
              </div>

              <div className='z-10 h-full'>
                <ApexCharts
                  options={options}
                  series={series}
                  type='area'
                  height='100%'
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default TopClickedAreasGraph
