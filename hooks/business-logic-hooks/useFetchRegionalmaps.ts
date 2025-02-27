'use client'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { fetchAnalytics, getAllLandings } from '@/lib/queries'
import {
  getRegionalMapData,
  getRegionalMapTopFiveCountries,
  getRegionalMapCountriesIframe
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
    const selectedLandingPage =
      landingPages?.pages?.length > 0
        ? landingPages?.pages?.find(
            page => page.landingPageId === selectedLandingPageId
          )
        : null
    const SubPages =
      selectedLandingPage && selectedLandingPage.Page
        ? selectedLandingPage.Page.map(page => {
            return page
          })
        : []
    if (SubPages?.length > 0) {
      analyticsDispatch({
        type: 'UPDATE_FUNNEL_ID_FILTER',
        payload: {
          funnel_id: SubPages[0]
        }
      })
    }
  }

  const fetchLandings = useCallback(async () => {
    const { data: user } = await supabase.auth.getUser()
    const landings = await getAllLandings(user.user?.email || '')
    if (landings.length > 0) {
      analyticsDispatch({
        type: 'SELECT_LANDING_PAGE',
        payload: { selectedLandingpageId: landings[0].landingPageId }
      })
      analyticsDispatch({ type: 'SAVE_LANDINGS', payload: { pages: landings } })
      if (
        !analytics.dropOffPercentage.filters?.funnel_id?.pageId &&
        Array.isArray(landings[0]?.Page) &&
        landings[0]?.Page?.length > 0
      ) {
        analyticsDispatch({
          type: 'UPDATE_FUNNEL_ID_FILTER',
          payload: {
            funnel_id: {
              ...landings[0]?.Page[0],
              aiEnhanced: landings[0]?.Page[0]?.aiEnhanced || false
            }
          }
        })
      }
    }
  }, [supabase.auth])

  const fetchAllAnalytics = useCallback(async () => {
    setIsFetching(true)
    if (selectedLandingPage) {
      const { heatmapViewUrl, iframe_url } = await fetchAnalytics(
        selectedLandingPage.siteId,
        analytics.dropOffPercentage.filters?.funnel_id?.siteHsrId || -1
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
    if (response?.length >= 0) {
      analyticsDispatch({
        type: 'SET_TOP_5_COUNTRIES_REGIONAL_MAPS_DATA',
        payload: response
      })
    }
  }

  const fetchRegionalIframesForFilters = async () => {
    const { period } = analytics.reginalMap.filters

    try {
      setIsFetching(true)

      const response = await getRegionalMapCountriesIframe(
        selectedLandingPage?.siteId || -1,
        period
      )

      if (response && response.iframe_url) {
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
    }
  }

  useEffect(() => {
    if (!landingPages.isFetched) {
      fetchLandings()
    }
  }, [fetchLandings])

  useEffect(() => {
    console.log('useEffect triggered')
    console.log('selectedLandingPageId:', selectedLandingPageId)
    console.log('filters:', analytics.reginalMap.filters)
    if (selectedLandingPageId) {
      console.log('Calling fetch functions')
      fetchRegionalMap()
      fetchRegioanlMapTop5CountriesAnalytics()
      fetchRegionalIframesForFilters()
    }
  }, [selectedLandingPageId, analytics.reginalMap.filters])

  useEffect(() => {
    if (
      selectedLandingPageId &&
      analytics.dropOffPercentage.filters?.funnel_id?.pageId
    ) {
      fetchAllAnalytics()
    }
  }, [analytics.dropOffPercentage.filters])

  return { isFetching, handleSelectedlandingPageIdChange }
}

export default useFetchRegionalMaps
