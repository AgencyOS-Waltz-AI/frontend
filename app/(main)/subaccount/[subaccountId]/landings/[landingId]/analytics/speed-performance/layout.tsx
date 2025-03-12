'use client'
import AnalyticsHeaderInternal from '@/components/analytics/AnalyticsHeaderInternal'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import useFetchSpeedPerformance from '@/hooks/business-logic-hooks/useFetchSpeedPerformance'
import React from 'react'
import AiPrediction from '@/components/analytics/AI-prediction/AiPrediction'
import { exportCSV } from '@/lib/exportChart'
import useFetchLocationData from '@/hooks/business-logic-hooks/useFetchLocationData'
import { MainLoader } from '@/components/ui/loading_'
import { EmptyLandingPage } from '@/components/ui/EmptyLandingPage'
import { useCreateLandingPage } from '@/hooks/business-logic-hooks/useCreateLandingPage'

interface SpeedPerformanceLayoutProps {
  children: React.ReactNode
}

const SpeedPerformanceLayout = ({ children }: SpeedPerformanceLayoutProps) => {
  const { analyticsState } = useAnalytics()
  const { landingPages, selectedLandingPageId, analytics } = analyticsState
  const {
    handleSelectedlandingPageIdChange,
    fetchMoreLandings,
    totalLandings,
    isFetchingLandingPages
  } = useFetchSpeedPerformance()
  const { loading, states, countries, cities } = useFetchLocationData(true)
  const { isCreateLandingModalOpen, handleOpenModal, handleCreateLandingPage } = useCreateLandingPage()

  if (landingPages.isFetched && landingPages.pages.length <= 0) {
    return (
      <div>
        <AnalyticsHeaderInternal
          analyticsType='speed_performance'
          fetchMoreLandings={fetchMoreLandings}
          heading='Speed Performance'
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

  const onExportButtonClick = () => {
    exportCSV(analytics?.charts?.data)
  }

  return (
    <div className='flex-1 px-8 py-6'>
      <AnalyticsHeaderInternal
        analyticsType='speed_performance'
        heading='Speed Performance'
        fetchMoreLandings={fetchMoreLandings}
        isFetching={landingPages.isFetching}
        selectedLandingPageId={selectedLandingPageId}
        handleSelectedlandingPageIdChange={handleSelectedlandingPageIdChange}
        landingPages={landingPages.pages}
        showFilterButton={true}
        isSpeedPerformanceFilter={true}
        onExportCsv={onExportButtonClick}
        showExportButton={true}
        locationData={{ loading, states, cities, countries }}
        totalLandings={totalLandings}
        isFetchingLandingPages={isFetchingLandingPages}
      />

      {landingPages.isFetching ? (
        <div className='my-8 w-full text-center'>
          <MainLoader/>
        </div>
      ) : (
        <div className='flex w-full flex-col gap-8'>
          {children}
          <AiPrediction />
        </div>
      )}
    </div>
  )
}

export default SpeedPerformanceLayout
