'use client'
import SpeedPerformanceBarGraph from '@/components/analytics/graphs/SpeedPerformanceBarGraph'
import TimeToFirstByteGraph from '@/components/analytics/graphs/TimeToFirstByteGraph'
// import ImpactOnEngagementGraph from '@/components/analytics/graphs/ImpactOnEngagementGraph'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import React from 'react'

const SpeedPerformancePage = () => {
  const { analyticsState } = useAnalytics()
  const { speed_performance } = analyticsState.analytics

  return (
    <div className='space-y-4'>
      <div className='grid grid-cols-2 gap-4'>
        <SpeedPerformanceBarGraph
          title='Page Load time'
          avg_page_load={true}
          avg_server_respnse={false}
        />
        <SpeedPerformanceBarGraph
          title='Server Response time'
          avg_page_load={false}
          avg_server_respnse={true}
        />
      </div>
      <TimeToFirstByteGraph
        datewiseData={speed_performance.datewiseData}
        isFetching={speed_performance.isFetching}
      />
      {/* <ImpactOnEngagementGraph avg_time_on_page={true} /> */}
    </div>
  )
}

export default SpeedPerformancePage
