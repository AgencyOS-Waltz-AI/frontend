'use client'
import AiPrediction from '@/components/analytics/AI-prediction/AiPrediction'
import AnalyticsHeader from '@/components/analytics/AnalyticsHeader'
import AnalyticsHeaderInternal from '@/components/analytics/AnalyticsHeaderInternal'
import AnalyticsMap from '@/components/analytics/AnalyticsMap'
import AnalyticsTop5CountriesTable from '@/components/analytics/tables/AnalyticsTop5CountriesTable'
import { EmptyLandingPage } from '@/components/ui/EmptyLandingPage'
import { MainLoader } from '@/components/ui/loading_'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { useCreateLandingPage } from '@/hooks/business-logic-hooks/useCreateLandingPage'
import useFetchRegionalMaps from '@/hooks/business-logic-hooks/useFetchRegionalmaps'
import React from 'react'

const AnalyticsRegionalMapDetailPage = () => {
  const { analyticsState } = useAnalytics()
  const {
    handleSelectedlandingPageIdChange,
    isFetching,
    fetchMoreLandings,
    totalLandings,
    isFetchingLandingPages
  } = useFetchRegionalMaps()

  const { landingPages, selectedLandingPageId, analytics } = analyticsState
  const { isCreateLandingModalOpen, handleOpenModal, handleCreateLandingPage } = useCreateLandingPage()

  if (landingPages.isFetched && landingPages.pages.length <= 0) {
    return (
      <div>
        <AnalyticsHeader
          heading='Regional Maps'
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
        analyticsType='reginalMap'
        fetchMoreLandings={fetchMoreLandings}
        heading='Regional Mapping'
        isFetching={landingPages.isFetching}
        selectedLandingPageId={selectedLandingPageId}
        handleSelectedlandingPageIdChange={handleSelectedlandingPageIdChange}
        landingPages={landingPages.pages}
        showFilterButton={true}
        totalLandings={totalLandings}
        isFetchingLandingPages={isFetchingLandingPages}
      />

      {landingPages.isFetching ? (
        <div className='my-8 text-center'>
          {' '}
          <MainLoader/>
        </div>
      ) : (
        <div className='flex flex-col gap-4 px-8 py-4'>
          <AnalyticsMap
            identifier='countries_regional_map'
            isFetching={isFetching}
            iframes={analytics.iframe_urls}
            name='Regional map'
            type='regionalmaps'
            path='/regional-maps'
            showExploreButton={false}
          />
          <AnalyticsTop5CountriesTable />
          <AiPrediction />
        </div>
      )}
    </div>
  )
}

export default AnalyticsRegionalMapDetailPage
