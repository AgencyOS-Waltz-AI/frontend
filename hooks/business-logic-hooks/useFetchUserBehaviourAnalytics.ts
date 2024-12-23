import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { getAllLandings } from '@/lib/queries'
import { getUserBehaviourAnalysis } from '@/lib/services'
import { createClient } from '@/utils/supabase/client'
import { useCallback, useEffect } from 'react'

const useFetchUserBehaviourAnalytics = () => {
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

  async function fetchUserBehaviourAnalysis() {
    const response3 = await getUserBehaviourAnalysis({
      site_id: selectedLandingPage?.siteId || -1,
      ...analytics.userBehaviourAnalysis.filters
    })
    if (response3 !== null && response3.length > 0) {
      analyticsDispatch({
        type: 'SET_USER_BEHAVIOUR_ANALYSIS_DATA',
        paylaod: response3
      })
    } else {
      analyticsDispatch({
        type: 'SET_USER_BEHAVIOUR_ANALYSIS_DATA',
        paylaod: []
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
      fetchUserBehaviourAnalysis()
    }
  }, [analytics.userBehaviourAnalysis.filters, selectedLandingPageId])

  return { handleSelectedlandingPageIdChange }
}

export default useFetchUserBehaviourAnalytics
