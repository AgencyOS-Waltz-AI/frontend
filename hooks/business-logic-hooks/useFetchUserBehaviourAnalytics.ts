import { getUserData } from '@/app/(main)/agency/(auth)/helper'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import {
  getUserBehaviourAnalysis,
  getUserBehaviourHeatmap,
  getUserBehaviourHoverEngagement,
  getUserBehaviourTimeOnPage,
  getUserBehaviourScrollDepth
} from '@/lib/client-services'
import { getAllLandingPages } from '@/lib/landing-service'
import { createClient } from '@/utils/supabase/client'
import { fetchAnalytics } from '@/lib/client-services'
// import { elements } from 'chart.js'
import { useCallback, useEffect, useState } from 'react'

const useFetchUserBehaviourAnalytics = () => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { selectedLandingPageId, landingPages, analytics } = analyticsState
  const supabase = createClient()
  const [hasMore, setHasMore] = useState(true)
  const [isloadMore, setIsloadMore] = useState(false)
  const [apiCompletion, setApiCompletion] = useState({
    analysis: false,
    hoverEngagement: false,
    heatmap: false,
    timeOnPage: false,
    scrollDepth: false
  });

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

  const fetchMoreLandings = useCallback(async () => {
    if (!hasMore || isloadMore) {
      // console.log(
      //   'Skipping fetch - hasMore:',
      //   hasMore,
      //   'isFetching:',
      //   isFetching
      // )
      return
    }

    try {
      setIsloadMore(true)
      // const { data: user } = await supabase.auth.getUser()
      const user =getUserData();

      const { landings, totalCount } = await getAllLandingPages(
        true,
        landingPages.pageNumber,
        5
      )
      if (landings.length === 0) {
        setHasMore(false)
        analyticsDispatch({
          type: 'APPEND_LANDINGS',
          payload: {
            pages: landingPages.pages,
            pageNumber: landingPages.pageNumber,
            totalLandings: 0
          }
        })
      } else {
        analyticsDispatch({
          type: 'APPEND_LANDINGS',
          payload: {
            pages: [...landingPages.pages, ...landings],
            pageNumber: landingPages.pageNumber + 1,
            totalLandings: totalCount
          }
        })
        // setPage(prev => prev + 1)
      }
    } catch (error) {
      console.error('Error fetching more landings:', error)
    } finally {
      setIsloadMore(false)
    }
  }, [landingPages.pageNumber, hasMore, landingPages.pages])

  const fetchLandings = useCallback(async () => {
    // const { data: user } = await supabase.auth.getUser()
    const user =getUserData();

    const { landings, totalCount } = await getAllLandingPages(
      true,
      1,
      5
    )

    if (landings.length > 0) {
      analyticsDispatch({
        type: 'SELECT_LANDING_PAGE',
        payload: { selectedLandingpageId: landings[0].landingPageId }
      })
      analyticsDispatch({
        type: 'SAVE_LANDINGS',
        payload: { pages: landings, pageNumber: 2, totalLandings: totalCount }
      })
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
    } else {
      analyticsDispatch({
        type: 'SAVE_LANDINGS',
        payload: { pages: [], pageNumber: 1, totalLandings: totalCount }
      })
    }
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
    setApiCompletion(prev => ({ ...prev, analysis: true }));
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
    setApiCompletion(prev => ({ ...prev, hoverEngagement: true }));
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
    setApiCompletion(prev => ({ ...prev, heatmap: true }));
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
    setApiCompletion(prev => ({ ...prev, timeOnPage: true }));
  }

  async function fetchUserBehaviourScrollDepth() {
    const funnelId =
      analyticsState.analytics.userBehaviourAnalysisScrollDepth.filters
        ?.funnel_id?.funnelId || -1
    const { funnel_id, ...remainingFilters } =
      analytics.userBehaviourAnalysisScrollDepth.filters
    // console.log(funnel_id)
    const response = await getUserBehaviourScrollDepth({
      site_id: selectedLandingPage?.siteId || -1,
      funnel_id: funnelId,
      ...remainingFilters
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
    setApiCompletion(prev => ({ ...prev, scrollDepth: true }));
  }
  const fetchAllAnalytics = useCallback(async () => {
    if (selectedLandingPage) {
      const { heatmapViewUrl, iframe_url } = await fetchAnalytics(
        selectedLandingPage.siteId,
        analyticsState.analytics.dropOffPercentage.filters?.funnel_id
          ?.siteHsrId || -1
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
    if (
      selectedLandingPageId &&
      analytics.userBehaviourAnalysisHoverEngagement.filters?.funnel_id?.pageId
    ) {
      fetchUserBehaviourHoverEngagement()
      fetchAllAnalytics()
    }
  }, [analytics.userBehaviourAnalysisHoverEngagement.filters])

  useEffect(() => {
    if (
      selectedLandingPageId &&
      analytics.userBehaviourAnalysisHeatmap.filters?.funnel_id?.pageId
    ) {
      fetchUserBehaviourHeatmap()
    }
  }, [analytics.userBehaviourAnalysisHeatmap.filters])

  useEffect(() => {
    if (selectedLandingPageId) {
      fetchUserBehaviourTimeOnPage()
    }
  }, [analytics.userBehaviourAnalysisTimeOnPage.filters, selectedLandingPageId])

  useEffect(() => {
    if (
      selectedLandingPageId &&
      analytics.userBehaviourAnalysisHeatmap.filters?.funnel_id?.pageId
    ) {
      fetchUserBehaviourScrollDepth()
    }
  }, [analytics.userBehaviourAnalysisScrollDepth.filters])

  useEffect(() => {
    if (
      apiCompletion.analysis &&
      apiCompletion.hoverEngagement &&
      apiCompletion.heatmap &&
      apiCompletion.timeOnPage &&
      apiCompletion.scrollDepth
    ) {
      analyticsDispatch({ type: 'RESET_ALL_FETCHING_STATES' });
  
      setApiCompletion({
        analysis: false,
        hoverEngagement: false,
        heatmap: false,
        timeOnPage: false,
        scrollDepth: false
      });
    }
  }, [apiCompletion]);

  return {
    handleSelectedlandingPageIdChange,
    fetchMoreLandings,
    totalLandings: landingPages.totalLandings,
    isFetchingLandingPages: isloadMore
  }
}

export default useFetchUserBehaviourAnalytics
