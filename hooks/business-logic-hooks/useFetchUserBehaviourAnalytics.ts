import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { fetchAnalytics, getAllLandings } from '@/lib/queries'
import {
  getUserBehaviourAnalysis,
  getUserBehaviourHeatmap,
  getUserBehaviourHoverEngagement,
  getUserBehaviourTimeOnPage,
  getUserBehaviourScrollDepth
} from '@/lib/services'
import { createClient } from '@/utils/supabase/client'
// import { elements } from 'chart.js'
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
    if (response3 !== null && response3?.length > 0) {
      analyticsDispatch({
        type: 'SET_USER_BEHAVIOUR_ANALYSIS_DATA',
        payload: response3
      })
    } else {
      analyticsDispatch({
        type: 'SET_USER_BEHAVIOUR_ANALYSIS_DATA',
        payload: []
      })
    }
  }

  async function fetchUserBehaviourHoverEngagement() {
    const response4 = await getUserBehaviourHoverEngagement({
      site_id: selectedLandingPage?.siteId || -1,
      ...analytics.userBehaviourAnalysisHoverEngagement.filters
    })
    if (response4) {
      analyticsDispatch({
        type: 'SET_USER_BEHAVIOUR_HOVER_ENGAGEMENT_DATA',
        payload: response4
      })
    } else {
      analyticsDispatch({
        type: 'SET_USER_BEHAVIOUR_HOVER_ENGAGEMENT_DATA',
        payload: {
          nb_of_users: 0,
          avg_duration_on_page: 0,
          nb_of_actions: 0
        }
      })
    }
  }

  async function fetchUserBehaviourHeatmap() {
    const response5 = await getUserBehaviourHeatmap({
      site_id: selectedLandingPage?.siteId || -1,
      ...analytics.userBehaviourAnalysisHeatmap.filters
    })
    if (response5 && response5.elements && response5.elements.length > 0) {
      analyticsDispatch({
        type: 'SET_USER_BEHAVIOUR_HEATMAP_DATA',
        payload: {
          elements: response5.elements
        }
      })
    } else {
      analyticsDispatch({
        type: 'SET_USER_BEHAVIOUR_HEATMAP_DATA',
        payload: {
          elements: []
        }
      })
    }
  }
  async function fetchUserBehaviourTimeOnPage() {
    const response5 = await getUserBehaviourTimeOnPage({
      site_id: selectedLandingPage?.siteId || -1,
      ...analytics.userBehaviourAnalysisTimeOnPage.filters
    })
    if (response5 && response5.length > 0) {
      analyticsDispatch({
        type: 'SET_USER_BEHAVIOUR_TIME_ON_PAGE_DATA',
        payload: response5
      })
    } else {
      analyticsDispatch({
        type: 'SET_USER_BEHAVIOUR_TIME_ON_PAGE_DATA',
        payload: []
      })
    }
  }

  async function fetchUserBehaviourScrollDepth() {
    const response = await getUserBehaviourScrollDepth({
      site_id: selectedLandingPage?.siteId || -1,
      ...analytics.userBehaviourAnalysisScrollDepth.filters
    })
    if (response) {
      analyticsDispatch({
        type: 'SET_USER_BEHAVIOUR_SCROLL_DEPTH_DATA',
        payload: response
      })
    } else {
      analyticsDispatch({
        type: 'SET_USER_BEHAVIOUR_SCROLL_DEPTH_DATA',
        payload: { cumulative_data: {}, daily_data: {} }
      })
    }
  }
  const fetchAllAnalytics = useCallback(async () => {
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
  }, [selectedLandingPageId])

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

  useEffect(() => {
    if (selectedLandingPageId) {
      fetchUserBehaviourHoverEngagement()
      fetchAllAnalytics()
    }
  }, [
    analytics.userBehaviourAnalysisHoverEngagement.filters,
    selectedLandingPageId
  ])

  useEffect(() => {
    if (selectedLandingPageId) {
      fetchUserBehaviourHeatmap()
    }
  }, [analytics.userBehaviourAnalysisHeatmap.filters, selectedLandingPageId])

  useEffect(() => {
    if (selectedLandingPageId) {
      fetchUserBehaviourTimeOnPage()
    }
  }, [analytics.userBehaviourAnalysisTimeOnPage.filters, selectedLandingPageId])

  useEffect(() => {
    if (selectedLandingPageId) {
      fetchUserBehaviourScrollDepth()
    }
  }, [
    analytics.userBehaviourAnalysisScrollDepth.filters,
    selectedLandingPageId
  ])

  return { handleSelectedlandingPageIdChange }
}

export default useFetchUserBehaviourAnalytics
