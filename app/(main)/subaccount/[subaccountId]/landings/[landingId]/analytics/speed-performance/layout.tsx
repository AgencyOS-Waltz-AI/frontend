'use client'
import AnalyticsHeaderInternal from '@/components/analytics/AnalyticsHeaderInternal'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import useFetchSpeedPerformance from '@/hooks/business-logic-hooks/useFetchSpeedPerformance'
import { Loader } from 'lucide-react'
import React from 'react'
import AiPrediction from '@/components/analytics/AI-prediction/AiPrediction'
import { exportCSV } from '@/lib/exportChart'
import useFetchLocationData from '@/hooks/business-logic-hooks/useFetchLocationData'
// import useFetchAnalytics from '@/hooks/business-logic-hooks/useFetchAnalytics'
// import { speedPerformancePredictionData } from '@/utils/constants'

interface SpeedPerformanceLayoutProps {
  children: React.ReactNode
}

const SpeedPerformanceLayout = ({ children }: SpeedPerformanceLayoutProps) => {
  const { analyticsState } = useAnalytics()
  const { landingPages, selectedLandingPageId, analytics } = analyticsState
  const {
    isFetching,
    handleSelectedlandingPageIdChange,
    fetchMoreLandings,
    totalLandings,
    isFetchingLandingPages
  } = useFetchSpeedPerformance()
  const { loading, states, countries, cities } = useFetchLocationData(true)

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
        <h1 className='my-3 text-center text-lg font-bold'>
          No Landing pages Available for tracking Analytics
        </h1>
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
        isFetching={isFetching}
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
          <Loader className='mx-auto animate-spin' />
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
