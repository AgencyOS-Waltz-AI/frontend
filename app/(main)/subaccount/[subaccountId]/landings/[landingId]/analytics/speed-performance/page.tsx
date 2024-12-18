'use client'
import AnalyticsHeader from '@/components/analytics/AnalyticsHeader'
import SpeedPerformanceBarGraph from '@/components/analytics/graphs/SpeedPerformanceBarGraph'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import useFetchSpeedPerformance from '@/hooks/business-logic-hooks/useFetchSpeedPerformance'
import { Loader } from 'lucide-react'
import React from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ScatterController,
  ArcElement
} from 'chart.js'
import AiPrediction from '@/components/analytics/AI-prediction/AiPrediction'
import { speedPerformancePredictionData } from '@/utils/constants'

ChartJS.register(
  ScatterController,
  CategoryScale,
  LinearScale,
  PointElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const AnalyticsSpeedPerformanceDetailPage = () => {
  const { analyticsState } = useAnalytics()

  const { landingPages, selectedLandingPageId } = analyticsState

  const { handleSelectedlandingPageIdChange } = useFetchSpeedPerformance()

  if (landingPages.isFetched && landingPages.pages.length <= 0) {
    return (
      <div>
        <AnalyticsHeader
          analyticsType='speed_performance'
          heading='Speed Performance'
          isFetching={landingPages.isFetching}
          selectedLandingPageId={selectedLandingPageId}
          handleSelectedlandingPageIdChange={() => {}}
          landingPages={landingPages.pages}
        />
        <h1 className='my-3 text-center text-lg font-bold'>
          No Landing pages Avalaible for tracking Analytics
        </h1>
      </div>
    )
  }

  return (
    <div className='flex-1'>
      <AnalyticsHeader
        analyticsType='speed_performance'
        heading='Speed Performance'
        isFetching={landingPages.isFetching}
        selectedLandingPageId={selectedLandingPageId}
        handleSelectedlandingPageIdChange={handleSelectedlandingPageIdChange}
        landingPages={landingPages.pages}
      />

      {landingPages.isFetching ? (
        <div className='my-8 text-center'>
          {' '}
          <Loader className='mx-auto animate-spin' />
        </div>
      ) : (
        <div className='grid grid-cols-2 gap-4 p-8'>
          <SpeedPerformanceBarGraph
            title='Page Load time'
            avg_page_load={true}
            avg_server_respnse={false}
            showExploreButton={false}
          />
          <SpeedPerformanceBarGraph
            title='Server Response time'
            avg_page_load={false}
            avg_server_respnse={true}
            showExploreButton={false}
          />
        </div>
      )}
      <AiPrediction data={speedPerformancePredictionData} />
    </div>
  )
}

export default AnalyticsSpeedPerformanceDetailPage
