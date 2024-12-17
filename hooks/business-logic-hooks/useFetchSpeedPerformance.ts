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

  async function fetchSpeedPerformanceAnalytics() {
    const response2 = await getPageSpeedPerformance({
      site_id: selectedLandingPage?.siteId || -1,
      ...analyticsState.analytics.speed_performance.filters
    })

    console.log('page performance', response2)
    if (response2 !== null) {
      const firstpage = Object.keys(response2?.countries?.world_wide)[0]
      const speedPerformanceData = response2.countries.world_wide[firstpage]
      analyticsDispatch({
        type: 'SET_SPEED_PERFORMACE_DATA',
        payload: {
          cumulativeData: speedPerformanceData['cumulative-data'],
          datewiseData: speedPerformanceData['datewise-data']
        }
      })
    } else {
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
