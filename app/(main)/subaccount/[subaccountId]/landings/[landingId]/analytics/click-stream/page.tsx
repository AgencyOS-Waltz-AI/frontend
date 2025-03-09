'use client'
import AiPrediction from '@/components/analytics/AI-prediction/AiPrediction'
import AnalyticsHeader from '@/components/analytics/AnalyticsHeader'
import ClickStreamDataDetailsGraph from '@/components/analytics/graphs/ClickStreamDataDetailsGraph'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import useFetchClickStreamAnalytics from '@/hooks/business-logic-hooks/useFetchClickStreamAnalytics'
// import useFetchAnalytics from '@/hooks/business-logic-hooks/useFetchAnalytics'
// import { clickStramPredictionData } from '@/utils/constants'
import { Loader } from 'lucide-react'
import React from 'react'
import TopClickedAreasGraph from '@/components/analytics/graphs/ClickStreamTopClickedAreasGraph'

const AnalyticsClickStreamDetailPage = () => {
  const { analyticsState } = useAnalytics()

  const { landingPages, selectedLandingPageId, analytics } = analyticsState
  const { clickStreamAnalyticData, isFetching } = analytics.clickStream

  const {
    handleSelectedlandingPageIdChange,
    fetchMoreLandings,
    totalLandings,
    isFetchingLandingPages
  } = useFetchClickStreamAnalytics()

  if (landingPages.isFetched && landingPages.pages.length <= 0) {
    return (
      <div>
        <AnalyticsHeader
          heading='Clickstream analysis'
          fetchMoreLandings={fetchMoreLandings}
          isFetching={landingPages.isFetching}
          selectedLandingPageId={selectedLandingPageId}
          handleSelectedlandingPageIdChange={() => {}}
          landingPages={landingPages.pages}
          isClickStreamFilter={true}
          analyticsType='clickStream'
          totalLandings={totalLandings}
          isFetchingLandingPages={isFetchingLandingPages}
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
        heading='Clickstream analysis'
        fetchMoreLandings={fetchMoreLandings}
        isFetching={landingPages.isFetching}
        selectedLandingPageId={selectedLandingPageId}
        handleSelectedlandingPageIdChange={handleSelectedlandingPageIdChange}
        landingPages={landingPages.pages}
        showDateFilter={true}
        isClickStreamFilter={true}
        analyticsType='clickStream'
        isExport={true}
        showSubPageDropdown={false}
        totalLandings={totalLandings}
        isFetchingLandingPages={isFetchingLandingPages}
      />

      {landingPages.isFetching ? (
        <div className='my-8 text-center'>
          {' '}
          <Loader className='mx-auto animate-spin' />
        </div>
      ) : (
        <div className='flex flex-col gap-4 px-8 py-6'>
          <ClickStreamDataDetailsGraph
            data={clickStreamAnalyticData}
            title='Clickstream Data'
            isFetching={isFetching}
          />

          <TopClickedAreasGraph
            data={clickStreamAnalyticData}
            isFetching={isFetching}
          />

          <AiPrediction isClickStream={true} />
        </div>
      )}
    </div>
  )
}

export default AnalyticsClickStreamDetailPage
