'use client'
import AiPrediction from '@/components/analytics/AI-prediction/AiPrediction'
import AnalyticsHeader from '@/components/analytics/AnalyticsHeader'
import AnalyticsHeaderInternal from '@/components/analytics/AnalyticsHeaderInternal'
import AnalyticsMap from '@/components/analytics/AnalyticsMap'
import AnalyticsTop5CountriesTable from '@/components/analytics/tables/AnalyticsTop5CountriesTable'
import { EmptyLandingPage } from '@/components/ui/EmptyLandingPage'
import { MainLoader } from '@/components/ui/loading_'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { CommonFilters } from '@/context/analytics-context/types'
import { useCreateLandingPage } from '@/hooks/business-logic-hooks/useCreateLandingPage'
import { getHeatMap, getRegionalMapCountriesIframe, getRegionalMapData, getRegionalMapTopFiveCountries } from '@/lib/client-services'
import React, { useCallback, useEffect, useState } from 'react'

const AnalyticsRegionalMapDetailPage = () => {
  const { analyticsState, analyticsDispatch } = useAnalytics()

  const { isCreateLandingModalOpen, handleOpenModal, handleCreateLandingPage } = useCreateLandingPage()
  const { landingPages, commonFilters, analytics } = analyticsState
  const { selectedLandingPageId, period, funnel_id } = commonFilters as CommonFilters
  const [isFetching, setIsFetching] = useState(true)
  const [isFetchingTopCountries, setIsFetchingTopCountries] = useState(true)
  const selectedLandingPage = landingPages.pages.find(lp => lp.landingPageId === selectedLandingPageId)

  const fetchAllHeatmapData = useCallback(async () => {
    if (!selectedLandingPage) return

    setIsFetching(true)

    try {
      if(funnel_id?.siteHsrId && period) {
      const getHeatMapResponse  = await getHeatMap(selectedLandingPage?.siteId, funnel_id?.siteHsrId)
      const getRegionalMapResponse =  await getRegionalMapCountriesIframe(selectedLandingPage?.siteId, period)

      if(getHeatMapResponse && getRegionalMapResponse)
      analyticsDispatch({
        type: 'SET_IFRAMES',
        payload: {
          heat_map: getHeatMapResponse?.heatmapViewUrl,
          countries_regional_map: getRegionalMapResponse?.iframe_url
        }
      })
    }
    } catch (error) {
      console.error('Error fetching iframe data:', error)
    } finally {
      setIsFetching(false)
      analyticsDispatch({ type: 'RESET_ALL_FETCHING_STATES' })
    }
  }, [selectedLandingPage, funnel_id?.siteHsrId])

  const fetchRegionalMap = useCallback(async () => {
    if (!selectedLandingPage) return

    try {
      const data = await getRegionalMapData({
        site_id: selectedLandingPage.siteId,
        ...analytics.reginalMap.filters,
        period: period,
      })

      analyticsDispatch({
        type: 'SET_REGIONAL_MAP_DATA',
        payload: data || []
      })
    } catch (error) {
      console.error('Error fetching regional map:', error)
    } finally {
      analyticsDispatch({ type: 'RESET_ALL_FETCHING_STATES' })
    }
  }, [selectedLandingPage, analytics.reginalMap.filters])

  const fetchTop5Countries = async () => {
    if (!selectedLandingPage || !period) return

    const { device_type, traffic_source, user_segment } = analytics.reginalMap.filters
    setIsFetchingTopCountries(true)
    try {
      const response = await getRegionalMapTopFiveCountries({
        site_id: selectedLandingPage.siteId,
        device_type,
        period,
        traffic_source,
        user_segment
      })

      analyticsDispatch({
        type: 'SET_TOP_5_COUNTRIES_REGIONAL_MAPS_DATA',
        payload: response || []
      })
    } catch (error) {
      console.error('Error fetching top 5 countries:', error)
    } finally {
      setIsFetchingTopCountries(false)
      analyticsDispatch({ type: 'RESET_ALL_FETCHING_STATES' })
    }
  }
  const handleAnalyticsProcess = useCallback(async () => {

    fetchRegionalMap()
    fetchTop5Countries()
    fetchAllHeatmapData()
   }, [
    period,
    analytics.reginalMap.filters,
    analyticsState.analytics.reginalMap.filters.device_type,
    analyticsState.analytics.reginalMap.filters.device_type,
  ])

  useEffect(() => {
    if (selectedLandingPageId) {
      handleAnalyticsProcess()
    }
  }, [analytics.reginalMap.filters])

  useEffect(() => {
    const ignore = false
    if (selectedLandingPageId) {
      handleAnalyticsProcess()
    }
    return () => {
      if(!ignore){
      analyticsDispatch({ type: 'SET_IFRAMES', payload: { heat_map: '', countries_regional_map: '' } })
      analyticsDispatch({ type: 'SET_REGIONAL_MAP_DATA', payload: [] })
      analyticsDispatch({ type: 'SET_TOP_5_COUNTRIES_REGIONAL_MAPS_DATA', payload: [] })
      }
  }
  }, [period])

  if (landingPages.isFetched && landingPages.pages.length <= 0) {
    return (
      <div>
        <AnalyticsHeader
         heading='Regional Maps'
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
          analyticsType='reginalMap'
          heading='Regional Mapping'
          showFilterButton
          isFetching={landingPages.isFetching}
          onFiltersChange={handleAnalyticsProcess}

        />

      {landingPages.isFetching ? (
        <div className='my-8 text-center'>
          {' '}
          <MainLoader/>
        </div>
      ) : (
        <div className='flex flex-col gap-4 mt-4'>
          <AnalyticsMap
            identifier='countries_regional_map'
            isFetching={isFetching}
            iframes={analytics.iframe_urls}
            name='Regional map'
            type='regionalmaps'
            path='/regional-maps'
            showExploreButton={false}
          />
          <AnalyticsTop5CountriesTable 
          isFetchingTopCountries={isFetchingTopCountries}/>
          <AiPrediction />
        </div>
      )}
    </div>
  )
}

export default AnalyticsRegionalMapDetailPage
