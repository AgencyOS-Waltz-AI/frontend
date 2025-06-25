'use client'
// import AiPrediction from '@/components/analytics/AI-prediction/AiPrediction'
import AnalyticsHeader from '@/components/analytics/AnalyticsHeader'
import AnalyticsHeaderInternal from '@/components/analytics/AnalyticsHeaderInternal'
import AnalyticsMap from '@/components/analytics/AnalyticsMap'
import AnalyticsTop5CountriesTable from '@/components/analytics/tables/AnalyticsTop5CountriesTable'
import { EmptyLandingPage } from '@/components/ui/EmptyLandingPage'
import { MainLoader } from '@/components/ui/loading_'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { CommonFilters } from '@/context/analytics-context/types'
import { useCreateLandingPage } from '@/hooks/business-logic-hooks/useCreateLandingPage'
import {
  getRegionalMapCountriesIframe,
  getRegionalMapData,
  getRegionalMapTopFiveCountries
} from '@/lib/client-services'
import { AnalyticsPageWrapper } from '@/components/analytics/AnalyticsPageWrapper'
import React, { useCallback, useEffect, useState } from 'react'

const AnalyticsRegionalMapDetailPage = () => {
  const { analyticsState, analyticsDispatch } = useAnalytics()

  const { isCreateLandingModalOpen, handleOpenModal, handleCreateLandingPage } =
    useCreateLandingPage()
  const { landingPages, commonFilters, analytics } = analyticsState
  const { selectedLandingPageId, period } = commonFilters as CommonFilters
  const [isFetching, setIsFetching] = useState(true)
  const [isFetchingTopCountries, setIsFetchingTopCountries] = useState(true)
  const selectedLandingPage = landingPages.pages.find(
    lp => lp.landingPageId === selectedLandingPageId
  )

  const fetchRegionalMap = useCallback(async () => {
    if (!selectedLandingPage) return

    try {
      setIsFetching(true)
      const data = await getRegionalMapData({
        site_id: selectedLandingPage.siteId,
        ...analytics.reginalMap.filters,
        period: period
      })

      analyticsDispatch({
        type: 'SET_REGIONAL_MAP_DATA',
        payload: data || []
      })
    } catch (error) {
      console.error('Error fetching regional map:', error)
    } finally {
      analyticsDispatch({ type: 'RESET_ALL_FETCHING_STATES' })
      setIsFetching(false)
    }
  }, [selectedLandingPage, analytics.reginalMap.filters, period])

  const fetchTop5Countries = async () => {
    if (!selectedLandingPage || !period) return

    const { device_type, traffic_source, user_segment } =
      analytics.reginalMap.filters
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

  const fetchRegionalIframesForFilters = async () => {
    if (!selectedLandingPage || !period) return
    try {
      const response = await getRegionalMapCountriesIframe(
        selectedLandingPage?.siteId || -1,
        period
      )

      if (response && response.iframe_url) {
        console.log(
          'Successfully fetched regional iframes:',
          response.iframe_url
        )
        analyticsDispatch({
          type: 'SET_REGIONAL_MAP_IFRAMES',
          payload: {
            iframe_url: response.iframe_url
          }
        })
      }
    } catch (error) {
      console.error('Error fetching regional iframes:', error)
      analyticsDispatch({
        type: 'SET_REGIONAL_MAP_IFRAMES',
        payload: {
          iframe_url: ''
        }
      })
    } finally {
      setIsFetching(false)
      analyticsDispatch({
        type: 'RESET_ALL_FETCHING_STATES'
      })
    }
  }

  const handleAnalyticsProcess = useCallback(async () => {
    fetchRegionalMap()
    fetchTop5Countries()
    fetchRegionalIframesForFilters()
  }, [
    selectedLandingPageId,
    period,
    analytics.reginalMap.filters,
    analyticsState.analytics.reginalMap.filters.device_type
  ])

  useEffect(() => {
    if (selectedLandingPageId) {
      handleAnalyticsProcess()
    }
  }, [analytics.reginalMap.filters, period])

  useEffect(() => {
    return () => {
      analyticsDispatch({ type: 'SET_REGIONAL_MAP_DATA', payload: [] })
      analyticsDispatch({
        type: 'SET_TOP_5_COUNTRIES_REGIONAL_MAPS_DATA',
        payload: []
      })
    }
  }, [period])

  if (landingPages.isFetched && landingPages.pages.length <= 0) {
    return (
      <AnalyticsPageWrapper pageName='Regional Maps Analytics'>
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
      </AnalyticsPageWrapper>
    )
  }

  return (
    <AnalyticsPageWrapper pageName='Regional Maps Analytics'>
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
            <MainLoader />
          </div>
        ) : (
          <div className='mt-4 flex flex-col gap-4'>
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
              isFetchingTopCountries={isFetchingTopCountries}
            />
            {/* <AiPrediction /> */}
          </div>
        )}
      </div>
    </AnalyticsPageWrapper>
  )
}

export default AnalyticsRegionalMapDetailPage
