import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import {
  fetchAnalytics,
  getAllLandings
  // getAllPagesForLandings
} from '@/lib/queries'
import {
  getClickStreamVisitDetails,
  // getDropOffAnalysis,
  getDropOffAnalysisByTrafficType,
  getDropOffAnalysisByVisitorType,
  getDropOffOverTime,
  getUserBehaviourHoverEngagement,
  getDropOffPercentage
} from '@/lib/client-services'
import { createClient } from '@/utils/supabase/client'
import { useCallback, useEffect, useState } from 'react'
import { device_type } from '@/context/analytics-context/types'

const useFetchDropOffAnalytics = () => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { selectedLandingPageId, landingPages, analytics } = analyticsState
  const supabase = createClient()
  const [hasMore, setHasMore] = useState(true)
  const [isloadMore, setIsloadMore] = useState(false)
  const [apiCompletion, setApiCompletion] = useState({
    trafficType: false,
    visitorType: false,
    dropOffOverTime: false,
    hoverEngagement: false,
    clickStream: false,
    dropOffPercentage: false,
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
        ? selectedLandingPage?.Page?.map(page => {
            return page
          })
        : []
    if (SubPages?.length > 0) {
      analyticsDispatch({
        type: 'UPDATE_FUNNEL_ID_FILTER',
        payload: {
          funnel_id: SubPages?.[0]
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
      const { data: user } = await supabase.auth.getUser()

      const { landings, totalCount } = await getAllLandings(
        user.user?.email || '',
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
    const { data: user } = await supabase.auth.getUser()
    const { landings, totalCount } = await getAllLandings(
      user.user?.email || '',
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
              ...landings?.[0]?.Page?.[0],
              aiEnhanced: landings?.[0]?.Page?.[0]?.aiEnhanced || false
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

  // async function fetchDropOffAnalysis() {
  //   const pages = await getAllPagesForLandings(selectedLandingPageId)
  //   const funnel_id = (pages && pages.length > 0 && pages[0].funnelId) || 0
  //   const response = await getDropOffAnalysis({
  //     site_id: selectedLandingPage?.siteId || -1,
  //     funnel_id: funnel_id === -1 ? 0 : funnel_id,
  //     period: 'last 7 days',
  //     device_type: 'desktop',
  //     traffic_source: '',
  //     user_segment: '',
  //     kpi: ''
  //   })
  //   if (response !== null) {
  //     analyticsDispatch({
  //       type: 'SET_DROP_OFF_ANALYSIS_DATA',
  //       payload: response
  //     })
  //   } else {
  //     analyticsDispatch({
  //       type: 'SET_DROP_OFF_ANALYSIS_DATA',
  //       payload: []
  //     })
  //   }
  // }
  async function fetchDropOffAnalysisByTrafficType() {
    const response = await getDropOffAnalysisByTrafficType({
      site_id: selectedLandingPage?.siteId || -1,
      period: analyticsState?.analytics?.dropOffByTrafficType?.filters?.period,
      device_type:
        analyticsState.analytics.dropOffByTrafficType.filters.device_type
    })
    if (response) {
      analyticsDispatch({
        type: 'SET_DROP_OFF_ANALYSIS_BY_TRAFFIC_TYPE_DATA',
        payload: response
      })
    } else {
      analyticsDispatch({
        type: 'SET_DROP_OFF_ANALYSIS_BY_TRAFFIC_TYPE_DATA',
        payload: {
          traffic_sources: [],
          total_exit_count: 0
        }
      })
    }
    setApiCompletion(prev => ({ ...prev, trafficType: true }));
    // analyticsDispatch({
    //   type: 'RESET_ALL_FETCHING_STATES'
    // })
  }
  async function fetchDropOffAnalysisByVisitorType() {
    const response = await getDropOffAnalysisByVisitorType({
      site_id: selectedLandingPage?.siteId || -1,
      period: analyticsState.analytics.dropOffByVisitorType.filters.period,
      device_type:
        analyticsState.analytics.dropOffByVisitorType.filters.device_type
    })
    if (response) {
      analyticsDispatch({
        type: 'SET_DROP_OFF_ANALYSIS_BY_VISITOR_TYPE_DATA',
        payload: response || {
          visitor_types: [],
          total_exit_count: 0
        }
      })
    } else {
      analyticsDispatch({
        type: 'SET_DROP_OFF_ANALYSIS_BY_VISITOR_TYPE_DATA',
        payload: {
          visitor_types: [],
          total_exit_count: 0
        }
      })
    }
    setApiCompletion(prev => ({ ...prev, visitorType: true }));
    // analyticsDispatch({
    //   type: 'RESET_ALL_FETCHING_STATES'
    // })
  }

  async function fetchDropOffOverTime() {
    const response = await getDropOffOverTime({
      site_id: selectedLandingPage?.siteId || -1,
      period: analyticsState.analytics.dropOffOverTime.filters.period,
      device_type:
      (analyticsState.analytics.dropOffOverTime.filters.device_type ??
        'desktop') as device_type,
      traffic_source:
        analyticsState.analytics.dropOffOverTime.filters.traffic_source,
      user_segment:
        analyticsState.analytics.dropOffOverTime.filters.user_segment,
      kpi: analyticsState.analytics.dropOffOverTime.filters.kpi
    })

    if (response) {
      analyticsDispatch({
        type: 'SET_DROP_OFF_OVER_TIME_DATA',
        payload: response
      })
    } else {
      analyticsDispatch({
        type: 'SET_DROP_OFF_OVER_TIME_DATA',
        payload: null
      })
    }
    setApiCompletion(prev => ({ ...prev, dropOffOverTime: true }));
    // analyticsDispatch({
    //   type: 'RESET_ALL_FETCHING_STATES'
    // })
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
    // analyticsDispatch({
    //   type: 'RESET_ALL_FETCHING_STATES'
    // })
  }

  async function fetchClickStreamData() {
    const response = await getClickStreamVisitDetails({
      site_id: selectedLandingPage?.siteId || -1,
      ...analytics.clickStream.filters
    })
    if (response !== null) {
      analyticsDispatch({
        type: 'SET_CLICK_STREAM_ANALYTICS_DATA',
        payload: {
          clickStreamAnalyticData: response
        }
      })
    } else {
      analyticsDispatch({
        type: 'SET_CLICK_STREAM_ANALYTICS_DATA',
        payload: {
          clickStreamAnalyticData: {
            'click-stream': [
              {
                label: '',
                'click-dimension': [],
                'click-count': 0
              }
            ],
            'top-click-areas': [
              {
                label: '',
                type: '',
                total_clicks: 0
              }
            ]
          }
        }
      })
    }
    setApiCompletion(prev => ({ ...prev, clickStream: true }));
    // analyticsDispatch({
    //   type: 'RESET_ALL_FETCHING_STATES'
    // })
  }

  async function fetchDropOffPercentage() {
    const response = await getDropOffPercentage({
      site_id: selectedLandingPage?.siteId || -1,
      funnel_id:
        analyticsState.analytics.dropOffPercentage.filters?.funnel_id
          ?.funnelId || -1,
      period: analyticsState.analytics.dropOffPercentage.filters.period,
      device_type:
        analyticsState.analytics.dropOffPercentage.filters.device_type,
      traffic_source:
        analyticsState.analytics.dropOffPercentage.filters.traffic_source,
      user_segment:
        analyticsState.analytics.dropOffPercentage.filters.user_segment,
      kpi: analyticsState.analytics.dropOffPercentage.filters.kpi
    })
    if (response) {
      analyticsDispatch({
        type: 'SET_DROP_OFF_PERCENTAGE_DATA',
        payload: response
      })
      analyticsDispatch({
        type: 'SET_DROP_OFF_ANALYSIS_DATA',
        payload: response
      })
    } else {
      analyticsDispatch({
        type: 'SET_DROP_OFF_PERCENTAGE_DATA',
        payload: null
      })
      analyticsDispatch({
        type: 'SET_DROP_OFF_ANALYSIS_DATA',
        payload: []
      })
    }
    setApiCompletion(prev => ({ ...prev, dropOffPercentage: true }));
    // analyticsDispatch({
    //   type: 'RESET_ALL_FETCHING_STATES'
    // })
  }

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
    if (!landingPages.isFetched) {
      fetchLandings()
    }
  }, [fetchLandings])

  useEffect(() => {
    if (selectedLandingPageId) {
      fetchClickStreamData()
    }
  }, [analytics.clickStream.filters, selectedLandingPageId])

  // useEffect(() => {
  //   if (selectedLandingPageId) {
  //     fetchDropOffAnalysis()
  //   }
  // }, [analytics.dropDownAnalysis.filters, selectedLandingPageId])

  useEffect(() => {
    if (selectedLandingPageId) {
      fetchDropOffOverTime()
    }
  }, [analytics.dropOffOverTime.filters, selectedLandingPageId])

  useEffect(() => {
    if (selectedLandingPageId) {
      fetchDropOffAnalysisByTrafficType()
    }
  }, [analytics.dropOffByTrafficType.filters, selectedLandingPageId])

  useEffect(() => {
    if (selectedLandingPageId) {
      fetchDropOffAnalysisByVisitorType()
    }
  }, [analytics.dropOffByVisitorType.filters, selectedLandingPageId])

  useEffect(() => {
    if (
      selectedLandingPageId &&
      analyticsState.analytics.dropOffPercentage.filters?.funnel_id?.pageId
    ) {
      fetchDropOffPercentage()
    }
  }, [analytics.dropOffPercentage.filters])

  useEffect(() => {
    if (
      apiCompletion.dropOffOverTime &&
      apiCompletion.dropOffPercentage &&
      apiCompletion.visitorType &&
      apiCompletion.trafficType &&
      apiCompletion.hoverEngagement &&
      apiCompletion.clickStream
    ) {
      analyticsDispatch({ type: 'RESET_ALL_FETCHING_STATES' });
  
      setApiCompletion({
        trafficType: false,
        visitorType: false,
        dropOffOverTime: false,
        hoverEngagement: false,
        clickStream: false,
        dropOffPercentage: false,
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

export default useFetchDropOffAnalytics
