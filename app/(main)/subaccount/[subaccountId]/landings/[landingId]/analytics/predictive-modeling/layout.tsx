'use client'
import AnalyticsHeaderInternal from '@/components/analytics/AnalyticsHeaderInternal'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
// import useFetchPredictiveModeling from '@/hooks/business-logic-hooks/useFetchPredictiveModeling'
import React from 'react'
// import AiPrediction from '@/components/analytics/AI-prediction/AiPrediction'
import { MainLoader } from '@/components/ui/loading_'
import { useCreateLandingPage } from '@/hooks/business-logic-hooks/useCreateLandingPage'
import { EmptyLandingPage } from '@/components/ui/EmptyLandingPage'

interface SpeedPerformanceLayoutProps {
  children: React.ReactNode
}

const PredictiveModelingLayout = ({
  children
}: SpeedPerformanceLayoutProps) => {
  const { analyticsState } = useAnalytics()
  const { landingPages } = analyticsState
  // const {
  //   handleSelectedlandingPageIdChange,
  //   fetchMoreLandings,
  //   totalLandings,
  //   isFetchingLandingPages
  // } = useFetchPredictiveModeling()
  const { isCreateLandingModalOpen, handleOpenModal, handleCreateLandingPage } = useCreateLandingPage()

  if (landingPages.isFetched && landingPages.pages.length <= 0) {
    return (
      <div>
          <AnalyticsHeaderInternal
          analyticsType='predictive_modeling'
          heading='Predictive/Historical analysis'
          showFilterButton
          isDropOffAnalysisFilter
          isFetching={landingPages.isFetching}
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
    <div className='flex-1 mt-4'>
          <AnalyticsHeaderInternal
          analyticsType='predictive_modeling'
          heading='Predictive/Historical analysis'
          showFilterButton
          isDropOffAnalysisFilter
          isFetching={landingPages.isFetching}

        />

      {landingPages.isFetching ? (
        <div className='my-8 text-center'>
          <MainLoader/>
        </div>
      ) : (
        <div className='flex flex-col gap-4'>
          {children}
          {/* <AiPrediction /> */}
        </div>
      )}
    </div>
  )
}

export default PredictiveModelingLayout
