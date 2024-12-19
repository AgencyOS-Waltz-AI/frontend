'use client'
import AiPrediction from '@/components/analytics/AI-prediction/AiPrediction'
import AnalyticsHeader from '@/components/analytics/AnalyticsHeader'
import AnalyticsMap from '@/components/analytics/AnalyticsMap'
import AnalyticsTop5CountriesTable from '@/components/analytics/tables/AnalyticsTop5CountriesTable'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import useFetchRegionalMaps from '@/hooks/business-logic-hooks/useFetchRegionalmaps'
import { speedPerformancePredictionData } from '@/utils/constants'
import { Loader } from 'lucide-react'
import React from 'react'

const AnalyticsRegionalMapDetailPage = () => {
  const { analyticsState } = useAnalytics()
  const { handleSelectedlandingPageIdChange, isFetching } =
    useFetchRegionalMaps()

  const { landingPages, selectedLandingPageId, analytics } = analyticsState

  if (landingPages.isFetched && landingPages.pages.length <= 0) {
    return (
      <div>
        <AnalyticsHeader
          heading='Regional Maps'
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
        heading='Regional Mapping'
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
        <div className='px-8 py-4'>
          <AnalyticsMap
            identifier='countries_regional_map'
            isFetching={isFetching}
            iframes={analytics.iframe_urls}
            name='Regional map'
            type='regionalmaps'
            // path='/subaccount/:subaccountId/landings/:landingId/analytics/regional-maps'
            showExploreButton={false}
          />
          <AnalyticsTop5CountriesTable />
        </div>
      )}
      <AiPrediction data={speedPerformancePredictionData} />
    </div>
  )
}

export default AnalyticsRegionalMapDetailPage
