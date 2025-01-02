'use client'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { fetchAnalytics, getAllLandings } from '@/lib/queries'
import {
  getRegionalMapData,
  getRegionalMapTopFiveCountries
} from '@/lib/services'
import { createClient } from '@/utils/supabase/client'
import { useCallback, useEffect, useState } from 'react'

const useFetchRegionalMaps = () => {
  const [isFetching, setIsFetching] = useState<boolean>(true)
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { selectedLandingPageId, landingPages, analytics } = analyticsState
  const supabase = createClient()

  const selectedLandingPage = landingPages.pages.find(
    landingpage => landingpage.landingPageId === selectedLandingPageId
  )

  const handleSelectedlandingPageIdChange = (selectedLandingPageId: string) => {
    analyticsDispatch({
      type: 'SELECT_LANDING_PAGE',
      payload: { selectedLandingpageId: selectedLandingPageId }
    })
  }

  const fetchLandings = useCallback(async () => {
    const { data: user } = await supabase.auth.getUser()
    const landings = await getAllLandings(user.user?.email || '')
    if (landings.length > 0)
      analyticsDispatch({
        type: 'SELECT_LANDING_PAGE',
        payload: { selectedLandingpageId: landings[0].landingPageId }
      })
    analyticsDispatch({ type: 'SAVE_LANDINGS', payload: { pages: landings } })
  }, [supabase.auth])

  const fetchAllAnalytics = useCallback(async () => {
    setIsFetching(true)
    if (selectedLandingPage) {
      const { heatmapViewUrl, iframe_url } = await fetchAnalytics(
        selectedLandingPage.siteId,
        selectedLandingPage.siteHsrId
      )

      analyticsDispatch({
        type: 'SET_IFRAMES',
        payload: {
          heat_map: heatmapViewUrl,
          countries_regional_map: iframe_url
        }
      })
    }

    setIsFetching(false)
  }, [selectedLandingPageId])

  async function fetchRegionalMap() {
    const data = await getRegionalMapData({
      site_id: selectedLandingPage?.siteId || -1,
      ...analytics.reginalMap.filters
    })
    console.log('regional map data', data)
    if (data !== null) {
      analyticsDispatch({
        type: 'SET_REGIONAL_MAP_DATA',
        payload: data
      })
    } else {
      analyticsDispatch({
        type: 'SET_REGIONAL_MAP_DATA',
        payload: []
      })
    }
  }

  const fetchRegioanlMapTop5CountriesAnalytics = async () => {
    const { device_type, period, traffic_source, user_segment } =
      analytics.reginalMap.filters

    const response = await getRegionalMapTopFiveCountries({
      site_id: selectedLandingPage?.siteId || -1,
      device_type,
      period,
      traffic_source,
      user_segment
    })
    console.log(response)
    if (response.length >= 0) {
      analyticsDispatch({
        type: 'SET_TOP_5_COUNTRIES_REGIONAL_MAPS_DATA',
        payload: response
      })
    }
  }

  useEffect(() => {
    if (!landingPages.isFetched) {
      fetchLandings()
    }
  }, [fetchLandings])

  useEffect(() => {
    if (selectedLandingPageId) {
      fetchRegionalMap()
      fetchRegioanlMapTop5CountriesAnalytics()
    }
  }, [selectedLandingPageId, analytics.reginalMap.filters])

  useEffect(() => {
    if (selectedLandingPageId) {
      fetchAllAnalytics()
    }
  }, [selectedLandingPageId])

  return { isFetching, handleSelectedlandingPageIdChange }
}

export default useFetchRegionalMaps
