'use client'
import * as React from 'react'
import AnalyticsHeader from '@/components/analytics/AnalyticsHeader'
import AnalyticsMap from '@/components/analytics/AnalyticsMap'
import { analyticsMapsTypes } from '@/utils/constants'
import { Loader } from 'lucide-react'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import SpeedPerformanceBarGraph from '@/components/analytics/graphs/SpeedPerformanceBarGraph'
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
import ClickStreamGraph from '@/components/analytics/graphs/ClickStreamGraph'
import UserBehaviourAnalysisGraph from '@/components/analytics/graphs/UserbehaviourGraph'
import useFetchAnalytics from '@/hooks/business-logic-hooks/useFetchAnalytics'
import PredictiveModelingGraph from '@/components/analytics/graphs/PredictiveModelingGraph'
import AnalyticsHeaderInternal from '@/components/analytics/AnalyticsHeaderInternal'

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

const Analytics = () => {
  const { analyticsState } = useAnalytics()
  const { analytics, landingPages, selectedLandingPageId } = analyticsState

  const { isFetchingIframes, handleSelectedlandingPageIdChange } =
    useFetchAnalytics()

  if (landingPages.isFetched && landingPages.pages.length <= 0) {
    return (
      <div>
        <AnalyticsHeader
          heading='Analytics'
          isFetching={landingPages.isFetching}
          selectedLandingPageId={selectedLandingPageId}
          handleSelectedlandingPageIdChange={handleSelectedlandingPageIdChange}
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
       <AnalyticsHeaderInternal
        analyticsType='dropDownAnalysis'
        heading='Analytics'
        isFetching={landingPages.isFetching}
        selectedLandingPageId={selectedLandingPageId}
        handleSelectedlandingPageIdChange={handleSelectedlandingPageIdChange}
        landingPages={landingPages.pages}
        showFilterButton={true}
        isDropOffAnalysisFilter={true}
      />

      {landingPages.isFetching ? (
        <div className='my-8 text-center'>
          {' '}
          <Loader className='mx-auto animate-spin' />
        </div>
      ) : (
        <div className='grid grid-cols-2 gap-4 p-4'>
          {analyticsMapsTypes?.map(e => {
            return (
              <AnalyticsMap
                isFetching={isFetchingIframes}
                identifier={e.identifier}
                iframes={analytics.iframe_urls}
                type={e.type}
                path={e.path}
                key={e.id}
                name={e.name}
              />
            )
          })}
          <SpeedPerformanceBarGraph
            title='Speed Performance'
            avg_page_load={true}
            avg_server_respnse={false}
          />
          <UserBehaviourAnalysisGraph />
          <ClickStreamGraph />
          <PredictiveModelingGraph title='Predictive Modeling' />
        </div>
      )}
    </div>
  )
}

export default Analytics
