import React from 'react'
import Chart from 'react-apexcharts'
import { ApexOptions } from 'apexcharts'
import { Info, Loader } from 'lucide-react'
import Link from 'next/link'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { useParams } from 'next/navigation'
import Image from 'next/image'

import {
  device_type,
  DropOffPercentageStep
} from '@/context/analytics-context/types'
import HeaderWithToggleGroup from '@/components/shared/Header/HeaderWithToggleGroup'
import { truncateLabel } from '@/utils/formatLabel'

interface DropOffAnalysisPercentageProps {
  analyticsType: 'dropOffPercentage'
  data: DropOffPercentageStep[] | null
  title: string
  showImage?: boolean
  showInfo?: boolean
  showExploreButton?: boolean
  className?: string
  headerClassName?: string
  imageUrl?: string
  showClass?: boolean
  isTruncateLabel?: boolean
}

const DropOffAnalysisPercentage = ({
  analyticsType,
  data,
  title,
  showClass,
  imageUrl = '/images/DropOffAnalysis.svg',
  headerClassName = 'border-slate-250 flex items-center gap-2 border-b pb-4',
  showExploreButton,
  showImage = true,
  showInfo = true,
  isTruncateLabel = false,
  className = 'rounded-lg border border-slate-200 bg-white p-4 shadow-sm'
}: DropOffAnalysisPercentageProps) => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { filters, isFetching } = analyticsState.analytics[analyticsType]
  const params = useParams()

  const handleFilterChange = (value: device_type) => {
    analyticsDispatch({
      type: 'UPDATE_FILTERS',
      payload: {
        graphType: analyticsType,
        filters: { device_type: value }
      }
    })
  }

  const getExploreLink = () => {
    return `/subaccount/${params.subaccountId}/landings/${params.landingId}/analytics/drop-off`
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
      categories: isTruncateLabel
        ? (data?.map(item => truncateLabel(item.label)) ?? [])
        : (data?.map(item => item.label) ?? []),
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
          x: item?.label,
          y: parseFloat(item?.step_proceeded_rate?.replace('%', '')),
          fillColor: chartColors[index]
        })) ?? []
    }
  ]

  return (
    <div className={className}>
      <div className={`${headerClassName} mb-4`}>
        <div className='flex w-full items-center justify-between'>
          <div className='flex items-center'>
            {showImage && (
              <div className='mr-2 flex items-center gap-2'>
                <Image
                  src={imageUrl}
                  alt='Graph Icon'
                  width={48}
                  height={48}
                  className='text-slate-600'
                />
                <h3 className='font-semibold capitalize text-slate-700'>
                  {title}
                </h3>
              </div>
            )}
            {!showImage && (
              <h3 className='font-semibold capitalize text-slate-700'>
                {title}
              </h3>
            )}
            {showInfo && <Info />}
          </div>
          {showExploreButton && (
            <Link
              href={getExploreLink()}
              className='rounded-md px-4 py-2 text-blue-600 hover:bg-blue-50'
            >
              Explore
            </Link>
          )}
        </div>
      </div>
      <HeaderWithToggleGroup
        deviceType={filters.device_type as device_type}
        onDeviceChange={handleFilterChange}
        isLoading={isFetching}
      />

      <div className='relative'>
        <div className='flex justify-between px-4'>
          {data &&
            data?.length > 0 &&
            data.some(item => item?.step_proceeded_rate !== '0%') &&
            data?.map((item, index) => (
              <div
                key={index}
                className={`mb-2 flex flex-col items-center gap-2 ${showClass ? 'px-1' : ''}`}
              >
                <span className='text-xl font-bold text-gray-800'>
                  {item.step_proceeded_rate}
                </span>
                <span className='text-sm font-medium text-gray-600'>
                  {isTruncateLabel ? truncateLabel(item.label) : item.label}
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
          ) : !data ||
            !data?.length ||
            !data.some(item => item?.step_proceeded_rate !== '0%') ? (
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
