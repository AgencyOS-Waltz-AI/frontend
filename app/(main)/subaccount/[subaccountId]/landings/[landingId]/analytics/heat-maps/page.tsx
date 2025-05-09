'use client'
import AiPrediction from '@/components/analytics/AI-prediction/AiPrediction'
import AnalyticsHeader from '@/components/analytics/AnalyticsHeader'
import AnalyticsHeaderInternal from '@/components/analytics/AnalyticsHeaderInternal'
import AnalyticsMap from '@/components/analytics/AnalyticsMap'
import { EmptyLandingPage } from '@/components/ui/EmptyLandingPage'
import { MainLoader } from '@/components/ui/loading_'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { CommonFilters } from '@/context/analytics-context/types'
import { useCreateLandingPage } from '@/hooks/business-logic-hooks/useCreateLandingPage'
import { getHeatMap, getRegionalMapCountriesIframe, getRegionalMapData, getRegionalMapTopFiveCountries } from '@/lib/client-services'
// import useFetchAnalytics from '@/hooks/business-logic-hooks/useFetchAnalytics'
// import { speedPerformancePredictionData } from '@/utils/constants'

import React, { useCallback, useEffect, useState } from 'react'

const AnalyticsHeatMapsDetailPage = () => {
  const { analyticsState, analyticsDispatch  } = useAnalytics()

  const { isCreateLandingModalOpen, handleOpenModal, handleCreateLandingPage } = useCreateLandingPage()
  const { landingPages, commonFilters, analytics } = analyticsState
  const { selectedLandingPageId, period, funnel_id } = commonFilters as CommonFilters
  const [isFetching, setIsFetching] = useState(true)

  const selectedLandingPage = landingPages.pages.find(lp => lp.landingPageId === selectedLandingPageId)

  const fetchAllHeatmapData = async () => {
    if (!selectedLandingPage) return

    setIsFetching(true)

    try {
      if(funnel_id?.siteHsrId && period) {
        const getHeatMapResponse  = await getHeatMap(selectedLandingPage?.siteId, funnel_id?.siteHsrId)
      if(getHeatMapResponse)
      analyticsDispatch({
        type: 'SET_IFRAMES',
        payload: {
          heat_map: getHeatMapResponse?.heatmapViewUrl,
          countries_regional_map:''
        }
      })
    }
    } catch (error) {
      console.error('Error fetching iframe data:', error)
    } finally {
      setIsFetching(false)
      analyticsDispatch({ type: 'RESET_ALL_FETCHING_STATES' })
    }
  }


  const handleAnalyticsProcess = useCallback(() => {
    fetchAllHeatmapData()
  }, [
    selectedLandingPageId,
    period,
    analytics.reginalMap.filters,
    analyticsState.analytics.reginalMap.filters.device_type,
    analyticsState.analytics.reginalMap.filters.device_type])

  useEffect(() => {
    if (selectedLandingPageId) {
      handleAnalyticsProcess()
    }
  }, [analytics.reginalMap.filters,period])


  useEffect(() => {

    
    return () => {
      analyticsDispatch({ type: 'SET_IFRAMES', payload: { heat_map: '', countries_regional_map: '' } })

  }
  }, [period])

  


  if (landingPages.isFetched && landingPages.pages.length <= 0) {
    return (
      <div>
          <AnalyticsHeader
          heading='Heat Maps'
          onFiltersChange={handleAnalyticsProcess}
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
          showFilterButton
          isDropOffAnalysisFilter
          isFetching={landingPages.isFetching}
          onFiltersChange={handleAnalyticsProcess}

        />

      {landingPages.isFetching ? (
        <div className='my-8 text-center'>
          <MainLoader/>
        </div>
      ) : (
        <div className='flex flex-col gap-4 mt-4'>
            <AnalyticsMap
            identifier='heat_map'
            isFetching={isFetching}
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
