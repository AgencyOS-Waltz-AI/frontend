'use client'
import SpeedPerformanceBarGraph from '@/components/analytics/graphs/SpeedPerformanceBarGraph'
import TimeToFirstByteGraph from '@/components/analytics/graphs/TimeToFirstByteGraph'
import ImpactOnEngagementGraph from '@/components/analytics/graphs/ImpactOnEngagementGraph'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import React from 'react'

const SpeedPerformancePage = () => {
  const { analyticsState } = useAnalytics()
  const { speed_performance } = analyticsState.analytics

  return (
    <div className='space-y-4'>
      <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4'>
        <SpeedPerformanceBarGraph
          title='Page Load time'
          avg_page_load={true}
          avg_server_respnse={false}
          showImage={false}
          showInfo={false}
          showExploreButton={false}
          className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'
          headerClassName='border-b border-slate-200 flex items-center gap-2 pb-4'
        />
        <SpeedPerformanceBarGraph
          title='Server Response time'
          avg_page_load={false}
          avg_server_respnse={true}
          showImage={false}
          showInfo={false}
          showExploreButton={false}
          className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'
          headerClassName='border-b border-slate-200 flex items-center gap-2 pb-4'
        />
      </div>
      <TimeToFirstByteGraph
        datewiseData={speed_performance.datewiseData}
        isFetching={speed_performance.isFetching}
      />
      <ImpactOnEngagementGraph />
    </div>
  )
}

export default SpeedPerformancePage
