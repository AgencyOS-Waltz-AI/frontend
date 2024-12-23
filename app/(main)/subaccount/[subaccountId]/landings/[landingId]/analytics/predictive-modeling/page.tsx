// 'use client'
// import PredictiveModelingGraph from '@/components/analytics/graphs/PredictiveModelingGraph'
// import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
// import React from 'react'

// const AnalyticsPredictiveModelingDetailPage = () => {
//   const { analyticsState } = useAnalytics()
//   const { predictive_modeling } = analyticsState.analytics

//   return (
//     <div>
//       <PredictiveModelingGraph />
//     </div>
//   )
// }

// export default AnalyticsPredictiveModelingDetailPage
'use client'
import AiPrediction from '@/components/analytics/AI-prediction/AiPrediction'
import AnalyticsHeader from '@/components/analytics/AnalyticsHeader'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import useFetchPredictiveModeling from '@/hooks/business-logic-hooks/useFetchPredictiveModeling'
import { predictiveModelPredictionData } from '@/utils/constants'
import { Loader } from 'lucide-react'
import React from 'react'

const AnalyticsPredictiveModelingDetailPage = () => {
  const { analyticsState } = useAnalytics()

  const { landingPages, selectedLandingPageId } = analyticsState

  const { handleSelectedlandingPageIdChange } = useFetchPredictiveModeling()

  if (landingPages.isFetched && landingPages.pages.length <= 0) {
    return (
      <div>
        <AnalyticsHeader
          heading='Predictive Modeling'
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
        heading='Predictive Modeling'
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
        <div className=''>
          <AiPrediction data={predictiveModelPredictionData} />
        </div>
      )}
    </div>
  )
}

export default AnalyticsPredictiveModelingDetailPage
