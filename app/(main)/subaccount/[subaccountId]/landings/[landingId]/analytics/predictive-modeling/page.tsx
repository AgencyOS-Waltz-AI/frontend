'use client'
import PredictiveModelingGraph from '@/components/analytics/graphs/PredictiveModelingGraph'
// import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import React from 'react'

const PredictiveModelingPage = () => {
  // const { analyticsState } = useAnalytics()
  // const { predictive_modeling } = analyticsState.analytics

  return (
    <PredictiveModelingGraph
      title='Historical / Prediction Data'
      showImage={false}
      showInfo={false}
      showExploreButton={false}
      className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'
      headerClassName='border-slate-250 flex items-center gap-2 pb-4'
    />
  )
}

export default PredictiveModelingPage
