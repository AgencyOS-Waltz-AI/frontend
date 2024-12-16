import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { getAllLandings } from '@/lib/queries'
import { createClient } from '@/utils/supabase/client'
import { useCallback, useEffect } from 'react'

const useFetchPredictiveModeling = () => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { selectedLandingPageId, landingPages } = analyticsState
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

  useEffect(() => {
    if (!landingPages.isFetched) {
      fetchLandings()
    }
  }, [fetchLandings])

  //   useEffect(() => {
  //     if (selectedLandingPageId) {
  //         // fetch the analytics
  //     }
  //   }, [analytics.speed_performance.filters, selectedLandingPageId])

  return { handleSelectedlandingPageIdChange }
}

export default useFetchPredictiveModeling
