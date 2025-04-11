'use client'
import AiPrediction from '@/components/analytics/AI-prediction/AiPrediction'
import AnalyticsHeader from '@/components/analytics/AnalyticsHeader'
import AnalyticsHeaderInternal from '@/components/analytics/AnalyticsHeaderInternal'
// import HoverEngagementGraph from '@/components/analytics/user-behaviour/HoverEngagementGraph'
import TimeOnPageGraph from '@/components/analytics/user-behaviour/TimeOnPageGraph'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import useFetchDropOffAnalytics from '@/hooks/business-logic-hooks/useFetchDropOffAnalytics'
import {
  ResponseDropOffByTrafficType,
  ResponseDropOffByVisitorType
} from '@/lib/services'

import React from 'react'
import DropOffRateChart from '@/components/analytics/drop-off/DropOffRateChart'
import DropOffAnalysisPercentage from '@/components/analytics/drop-off/DropOffPercentage'
import { MainLoader } from '@/components/ui/loading_'
import { useCreateLandingPage } from '@/hooks/business-logic-hooks/useCreateLandingPage'
import { EmptyLandingPage } from '@/components/ui/EmptyLandingPage'
// import useFetchAnalytics from '@/hooks/business-logic-hooks/useFetchAnalytics'
// import TopClickedAreasGraph from '@/components/analytics/graphs/ClickStreamTopClickedAreasGraph'

const AnalyticsDropOffDetailPage = () => {
  const { analyticsState } = useAnalytics()

  const { landingPages, selectedLandingPageId, analytics } = analyticsState
  const {
    dropOffByTrafficType,
    dropOffByVisitorType,
    // userBehaviourAnalysisHoverEngagement,
    dropOffOverTime,
    dropOffPercentage
  } = analytics
  // const { clickStreamAnalyticData, isFetching } = analytics.clickStream
  const { isCreateLandingModalOpen, handleOpenModal, handleCreateLandingPage } = useCreateLandingPage()
  const {
    handleSelectedlandingPageIdChange,
    fetchMoreLandings,
    totalLandings,
    isFetchingLandingPages
  } = useFetchDropOffAnalytics()

  const mapTrafficSourcesToResponse = (data: ResponseDropOffByTrafficType) => {
    return data?.traffic_sources?.map(source => ({
      [source.traffic_type]: source.data.exit_rate
    }))
  }

  const mapVisitorTypesToResponse = (data: ResponseDropOffByVisitorType) => {
    return data?.visitor_types?.map(visitor => ({
      [visitor.visitor_type]: visitor?.data?.exit_rate
    }))
  }

  if (landingPages.isFetched && landingPages?.pages?.length <= 0) {
    return (
      <div>
        <AnalyticsHeader
          fetchMoreLandings={fetchMoreLandings}
          heading='Drop Off Analysis'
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
        analyticsType='dropDownAnalysis'
        heading='Drop Off Analysis'
        fetchMoreLandings={fetchMoreLandings}
        isFetching={landingPages.isFetching}
        selectedLandingPageId={selectedLandingPageId}
        handleSelectedlandingPageIdChange={handleSelectedlandingPageIdChange}
        landingPages={landingPages.pages}
        showFilterButton={true}
        isDropOffAnalysisFilter={true}
        showSubPageDropdown={true}
        totalLandings={totalLandings}
        isFetchingLandingPages={isFetchingLandingPages}
      />

      {landingPages.isFetching ? (
        <div className='my-8 text-center'>
          <MainLoader/>
        </div>
      ) : (
        <div className='mx-5 flex flex-col gap-4'>
          <DropOffAnalysisPercentage
            analyticsType='dropOffPercentage'
            data={dropOffPercentage?.data}
            title='Drop Off Analysis'
            showImage={false}
            showInfo={false}
            showExploreButton={false}
            className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'
            headerClassName='border-b border-slate-200 flex items-center gap-2 pb-4'
            isMainPage={false}
          />
          <div>
            <DropOffRateChart
              data={
                dropOffOverTime?.data ?? {
                  datewise_data: [],
                  drop_off_by_devices: []
                }
              }
              analyticsType='dropOffOverTime'
              title='Drop Off Rate Over Time'
            />
          </div>
          <div className='grid grid-cols-2 gap-8'>
            <TimeOnPageGraph
              analyticsType='dropOffByTrafficType'
              data={
                dropOffByTrafficType?.data
                  ? mapTrafficSourcesToResponse(dropOffByTrafficType?.data)
                  : []
              }
              title='Drop Off by Traffic Type'
            />
            <TimeOnPageGraph
              analyticsType='dropOffByVisitorType'
              data={
                dropOffByVisitorType?.data
                  ? mapVisitorTypesToResponse(dropOffByVisitorType?.data)
                  : []
              }
              totalExitCount={dropOffByVisitorType?.data?.total_exit_count || 0}
              title='Drop Off by Device Type'
            />
          </div>
          {/* <div className='mt-8 grid grid-cols-1 gap-8'>
            <HoverEngagementGraph
              identifier='heat_map'
              iframes={analytics?.iframe_urls}
              data={
                userBehaviourAnalysisHoverEngagement?.userBehaviourHoverEngagementData
              }
              analyticsType='userBehaviourAnalysisHoverEngagement'
              title='Scroll Heatmap'
            />
          </div> */}
          <div className='mb-6'>
            <AiPrediction
            predictionType='drop-off' 
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default AnalyticsDropOffDetailPage
