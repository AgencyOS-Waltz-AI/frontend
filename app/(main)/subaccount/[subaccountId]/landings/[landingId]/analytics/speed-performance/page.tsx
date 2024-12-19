'use client'
import SpeedPerformanceBarGraph from '@/components/analytics/graphs/SpeedPerformanceBarGraph'
import React from 'react'

const SpeedPerformancePage = () => {
  return (
    <div className='grid grid-cols-2 gap-x-5'>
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
  )
}

export default SpeedPerformancePage
