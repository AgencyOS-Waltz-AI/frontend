'use client'
import AiPrediction from '@/components/analytics/AI-prediction/AiPrediction'
import AnalyticsHeader from '@/components/analytics/AnalyticsHeader'
import AnalyticsHeaderInternal from '@/components/analytics/AnalyticsHeaderInternal'
import AnalyticsMap from '@/components/analytics/AnalyticsMap'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import useFetchRegionalMaps from '@/hooks/business-logic-hooks/useFetchRegionalmaps'
// import useFetchAnalytics from '@/hooks/business-logic-hooks/useFetchAnalytics'
// import { speedPerformancePredictionData } from '@/utils/constants'
import { Loader } from 'lucide-react'
import React from 'react'

const AnalyticsHeatMapsDetailPage = () => {
  const { analyticsState } = useAnalytics()
  const {
    handleSelectedlandingPageIdChange,
    isFetching,
    fetchMoreLandings,
    totalLandings,
    isFetchingLandingPages
  } = useFetchRegionalMaps()

  const { landingPages, selectedLandingPageId, analytics } = analyticsState

  if (landingPages.isFetched && landingPages.pages.length <= 0) {
    return (
      <div>
        <AnalyticsHeader
          heading='Heat Maps'
          fetchMoreLandings={fetchMoreLandings}
          isFetching={landingPages.isFetching}
          selectedLandingPageId={selectedLandingPageId}
          handleSelectedlandingPageIdChange={() => {}}
          landingPages={landingPages.pages}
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
      <AnalyticsHeaderInternal
        analyticsType='userBehaviourAnalysisHeatmap'
        heading='Heat Maps'
        fetchMoreLandings={fetchMoreLandings}
        isFetching={landingPages.isFetching}
        selectedLandingPageId={selectedLandingPageId}
        handleSelectedlandingPageIdChange={handleSelectedlandingPageIdChange}
        landingPages={landingPages.pages}
        showFilterButton={true}
        showSubPageDropdown={true}
        totalLandings={totalLandings}
        isFetchingLandingPages={isFetchingLandingPages}
      />

      {landingPages.isFetching ? (
        <div className='my-8 text-center'>
          {' '}
          <Loader className='mx-auto animate-spin' />
        </div>
      ) : (
        <div className='flex flex-col gap-6 p-4 px-8'>
          <AnalyticsMap
            identifier='heat_map'
            isFetching={isFetching}
            iframes={analytics.iframe_urls}
            name='Heat Map'
            type='heatmaps'
            path='/heat-maps'
            showExploreButton={false}
          />
          <div className=''>
            <AiPrediction />
          </div>
        </div>
      )}
    </div>
  )
}

export default AnalyticsHeatMapsDetailPage
