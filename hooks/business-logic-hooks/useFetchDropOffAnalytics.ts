import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { getAllLandings } from '@/lib/queries'
import { getDropOffAnalysis } from '@/lib/services'
import { createClient } from '@/utils/supabase/client'
import { useCallback, useEffect } from 'react'

const useFetchDropOffAnalytics = () => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { selectedLandingPageId, landingPages, analytics } = analyticsState
  const supabase = createClient()

  const selectedLandingPage = landingPages.pages.find(
    landingpage => landingpage.landingPageId === selectedLandingPageId
  )
  console.log(selectedLandingPage)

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

  async function fetchDropOffAnalysis() {
    const response = await getDropOffAnalysis({
      site_id: 2,
      funnel_id: 183,
      period: 'last 7 days',
      device_type: 'desktop',
      traffic_source: '',
      user_segment: '',
      kpi: ''
    })
    if (response !== null) {
      analyticsDispatch({
        type: 'SET_DROP_OFF_ANALYSIS_DATA',
        payload: response
      })
    } else {
      analyticsDispatch({
        type: 'SET_DROP_OFF_ANALYSIS_DATA',
        payload: []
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
      fetchDropOffAnalysis()
    }
  }, [analytics.dropDownAnalysis.filters, selectedLandingPageId])

  return { handleSelectedlandingPageIdChange }
}

export default useFetchDropOffAnalytics
