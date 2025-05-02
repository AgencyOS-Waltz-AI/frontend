'use client'
import AiPrediction from '@/components/analytics/AI-prediction/AiPrediction'
import AnalyticsHeader from '@/components/analytics/AnalyticsHeader'
import AnalyticsHeaderInternal from '@/components/analytics/AnalyticsHeaderInternal'
import AnalyticsMap from '@/components/analytics/AnalyticsMap'
import { EmptyLandingPage } from '@/components/ui/EmptyLandingPage'
import { MainLoader } from '@/components/ui/loading_'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { useCreateLandingPage } from '@/hooks/business-logic-hooks/useCreateLandingPage'
import useFetchRegionalMaps from '@/hooks/business-logic-hooks/useFetchRegionalmaps'
// import useFetchAnalytics from '@/hooks/business-logic-hooks/useFetchAnalytics'
// import { speedPerformancePredictionData } from '@/utils/constants'

import React from 'react'

const AnalyticsHeatMapsDetailPage = () => {
  const { analyticsState } = useAnalytics()
  const {
    handleSelectedlandingPageIdChange,
    isFetching,
    isFetchingIframes,
    fetchMoreLandings,
    totalLandings,
    isFetchingLandingPages
  } = useFetchRegionalMaps()
  const { isCreateLandingModalOpen, handleOpenModal, handleCreateLandingPage } = useCreateLandingPage()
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
        <EmptyLandingPage
          isCreateLandingModalOpen={isCreateLandingModalOpen}
          handleOpenModal={handleOpenModal}
          handleCreateLandingPage={handleCreateLandingPage}
        />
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
          <MainLoader/>
        </div>
      ) : (
        <div className='flex flex-col gap-4 mt-4'>
          <AnalyticsMap
            identifier='heat_map'
            isFetching={isFetchingIframes}
            iframes={analytics.iframe_urls}
            name='Heat Map'
            type='heatmaps'
            path='/heat-maps'
            showExploreButton={false}
          />
          <div>           
            <AiPrediction
            predictionType='heat-map'
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default AnalyticsHeatMapsDetailPage
