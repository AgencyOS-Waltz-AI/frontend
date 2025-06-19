'use client'
// import AiPrediction from '@/components/analytics/AI-prediction/AiPrediction'
import AnalyticsHeader from '@/components/analytics/AnalyticsHeader'
import ClickStreamDataDetailsGraph from '@/components/analytics/graphs/ClickStreamDataDetailsGraph'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import useFetchClickStreamAnalytics from '@/hooks/business-logic-hooks/useFetchClickStreamAnalytics'
import React from 'react'
import TopClickedAreasGraph from '@/components/analytics/graphs/ClickStreamTopClickedAreasGraph'
import { MainLoader } from '@/components/ui/loading_'
import { EmptyLandingPage } from '@/components/ui/EmptyLandingPage'
import { useCreateLandingPage } from '@/hooks/business-logic-hooks/useCreateLandingPage'

const AnalyticsClickStreamDetailPage = () => {
  const { analyticsState } = useAnalytics()

  const { landingPages, selectedLandingPageId, analytics } = analyticsState
  const { clickStreamAnalyticData, isFetching } = analytics.clickStream
  const { isCreateLandingModalOpen, handleOpenModal, handleCreateLandingPage } = useCreateLandingPage()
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
          <MainLoader/>
        </div>
      ) : (
        <div className='flex flex-col gap-4 mt-4'>
          <ClickStreamDataDetailsGraph
            data={clickStreamAnalyticData}
            title='Clickstream Data'
            isFetching={isFetching}
          />

          <TopClickedAreasGraph
            data={clickStreamAnalyticData}
            isFetching={isFetching}
          />

          {/* <AiPrediction isClickStream={true} /> */}
        </div>
      )}
    </div>
  )
}

export default AnalyticsClickStreamDetailPage
