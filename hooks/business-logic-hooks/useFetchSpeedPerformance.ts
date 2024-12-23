'use client'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { getAllLandings } from '@/lib/queries'
import {
  getPageSpeedPerformance,
  getPageUserEngagementImpact
} from '@/lib/services'
import { createClient } from '@/utils/supabase/client'
import { useCallback, useEffect } from 'react'

const useFetchSpeedPerformance = () => {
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

  const fetchSpeedPerformanceAnalytics = async () => {
    try {
      const response = await getPageSpeedPerformance({
        site_id: selectedLandingPage?.siteId || -1,
        period: analyticsState.analytics.speed_performance.filters.period,
        device_type:
          analyticsState.analytics.speed_performance.filters.device_type,
        traffic_source:
          analyticsState.analytics.speed_performance.filters.traffic_source,
        location_type:
          analyticsState.analytics.speed_performance.filters.location_type,
        locations: analyticsState.analytics.speed_performance.filters.locations
      })

      // Check if we have valid data
      if (
        !response?.countries?.world_wide ||
        Object.keys(response.countries.world_wide).length === 0
      ) {
        analyticsDispatch({
          type: 'SET_SPEED_PERFORMACE_DATA',
          payload: {
            cumulativeData: null,
            datewiseData: []
          }
        })
        return
      }

      const pageKey = Object.keys(response.countries.world_wide)[0]
      const pageData = response.countries.world_wide[pageKey]

      analyticsDispatch({
        type: 'SET_SPEED_PERFORMACE_DATA',
        payload: {
          cumulativeData: pageData?.['cumulative-data'] || null,
          datewiseData: pageData?.['datewise-data'] || []
        }
      })
    } catch (error) {
      console.error('Error fetching speed performance data:', error)
      analyticsDispatch({
        type: 'SET_SPEED_PERFORMACE_DATA',
        payload: {
          cumulativeData: null,
          datewiseData: []
        }
      })
    }
  }

  async function fetchUserEngagementImapact() {
    const data = await getPageUserEngagementImpact({
      site_id: selectedLandingPage?.siteId || -1,
      ...analytics.speed_performance.filters
    })
    analyticsDispatch({
      type: 'SET_USER_ENGAGEMENT_IMPACT',
      payload: data
    })
  }

  useEffect(() => {
    if (!landingPages.isFetched) {
      fetchLandings()
    }
  }, [fetchLandings])

  useEffect(() => {
    if (selectedLandingPageId) {
      fetchSpeedPerformanceAnalytics()
      fetchUserEngagementImapact()
    }
  }, [analytics.speed_performance.filters, selectedLandingPageId])

  return { handleSelectedlandingPageIdChange }
}

export default useFetchSpeedPerformance
