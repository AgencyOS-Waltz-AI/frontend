import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { getAllLandings } from '@/lib/queries'
import { getPageImpactOnUserEngagement } from '@/lib/services'
import { createClient } from '@/utils/supabase/client'
import { useCallback, useEffect } from 'react'

const useFetchImpactOnEngagement = () => {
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

  async function fetchImpactOnEngagement() {
    const response = await getPageImpactOnUserEngagement({
      site_id: selectedLandingPage?.siteId || -1,
      ...analytics.impact_on_user_engagement.filters
    })
    console.log('impact on user engagement response', response)

    if (response !== null) {
      analyticsDispatch({
        type: 'SET_IMPACT_ON_USER_ENGAGEMENT_DATA',
        payload: response
      })
    } else {
      analyticsDispatch({
        type: 'SET_IMPACT_ON_USER_ENGAGEMENT_DATA',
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
      fetchImpactOnEngagement()
    }
  }, [analytics.impact_on_user_engagement.filters, selectedLandingPageId])

  return { handleSelectedlandingPageIdChange }
}

export default useFetchImpactOnEngagement
