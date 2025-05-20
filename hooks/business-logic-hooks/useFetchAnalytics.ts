import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { device_type } from '@/context/analytics-context/types'
import { createClient } from '@/utils/supabase/client'
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  getClickStreamVisitDetails,
  getDropOffPercentage,
  getPageSpeedPerformance,
  getPredictiveModeling,
  getRegionalMapData,
  getUserBehaviourAnalysis
} from '@/lib/client-services'
import { getAllLandingPages } from '@/lib/landing-service'
import { fetchAnalytics } from '@/lib/client-services'
import { getUserData } from '@/app/(main)/agency/(auth)/helper'

const useFetchAnalytics = () => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { selectedLandingPageId, landingPages, analytics } = analyticsState
  // const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const supabase = createClient()
  const [isFetching, setIsFetching] = useState<boolean>(true)
  const [isloadMore, setIsloadMore] = useState(false)

  const requestCounterRef = useRef<Record<string, number>>({
    analytics: 0,
    clickStream: 0,
    speedPerformance: 0,
    userBehaviour: 0,
    regionalMap: 0,
    predictiveModeling: 0,
    dropOffPercentage: 0
  })

  const abortControllersRef = useRef<Record<string, AbortController | null>>({
    analytics: null,
    clickStream: null,
    speedPerformance: null,
    userBehaviour: null,
    predictiveModeling: null,
    regionalMap: null,
    dropOffPercentage: null
  })

  const [lastSelectedLandingPage, setLastSelectedLandingPage] = useState<
    string | null
  >(null)
  const requestTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const requestQueueRef = useRef<Array<() => Promise<void>>>([])
  const processingRequestRef = useRef<boolean>(false)

  const cancelPreviousRequest = (type: string) => {
    if (abortControllersRef.current[type]) {
      abortControllersRef.current[type]?.abort()
      abortControllersRef.current[type] = null
    }
  }

  const cancelAllPendingRequests = () => {
    Object.keys(abortControllersRef.current).forEach(type => {
      cancelPreviousRequest(type)
    })

    // Clear the queue
    requestQueueRef.current = []

    // Clear any pending timeout
    if (requestTimeoutRef.current) {
      clearTimeout(requestTimeoutRef.current)
      requestTimeoutRef.current = null
    }
  }

  const processQueue = useCallback(async () => {
    if (processingRequestRef.current || requestQueueRef.current.length === 0) {
      return
    }

    processingRequestRef.current = true

    try {
      const nextRequest = requestQueueRef.current.shift()
      if (nextRequest) {
        await nextRequest()
      }
    } catch (error) {
      console.error('Error processing queued request:', error)
    } finally {
      processingRequestRef.current = false
      // Add a small delay between requests
      setTimeout(() => {
        processQueue()
      }, 200)
    }
  }, [])

  const queueRequest = useCallback(
    (requestFn: () => Promise<void>) => {
      requestQueueRef.current.push(requestFn)
      processQueue()
    },
    [processQueue]
  )

  const selectedLandingPage = landingPages.pages.find(
    landingpage => landingpage.landingPageId === selectedLandingPageId
  )

  const handleSelectedlandingPageIdChange = useCallback(
    (selectedLandingPageId: string) => {
      if (requestTimeoutRef.current) {
        clearTimeout(requestTimeoutRef.current)
      }

      cancelAllPendingRequests()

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

      Object.keys(requestCounterRef.current).forEach(key => {
        requestCounterRef.current[key]++
      })

      setLastSelectedLandingPage(selectedLandingPageId)

      requestTimeoutRef.current = setTimeout(() => {
        if (lastSelectedLandingPage !== selectedLandingPageId) {
          return
        }

        queueRequest(() => fetchSpeedPerformanceAnalytics())
        queueRequest(() => fetchClickStreamData())
        queueRequest(() => fetchUserBehaviourAnalysis())
        queueRequest(() => fetchRegionalMap())
        queueRequest(() => fetchPredictiveModeling())
        queueRequest(() => fetchDropOffPercentage())
        queueRequest(() => fetchAllAnalytics())
      }, 300)
    },
    [landingPages?.pages, lastSelectedLandingPage, queueRequest]
  )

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
      const user=getUserData();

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
      analyticsDispatch({
        type: 'RESET_ALL_FETCHING_STATES'
      })
      setIsloadMore(false)
    }
  }, [landingPages.pageNumber, hasMore, landingPages.pages])

  const fetchLandings = useCallback(async () => {
    // const { data: user } = await supabase.auth.getUser()
    const user = getUserData();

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
      if (!analytics.dropOffPercentage.filters?.funnel_id?.pageId) {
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

  const fetchSpeedPerformanceAnalytics = async () => {
    const currentRequestId = ++requestCounterRef.current.speedPerformance

    cancelPreviousRequest('speedPerformance')
    const controller = new AbortController()
    abortControllersRef.current.speedPerformance = controller

    try {
      const response = await getPageSpeedPerformance(
        {
          site_id: selectedLandingPage?.siteId || -1,
          period: analyticsState.analytics.speed_performance.filters.period,
          device_type:
            analyticsState.analytics.speed_performance.filters.device_type,
          traffic_source:
            analyticsState.analytics.speed_performance.filters.traffic_source,
          location_type:
            analyticsState.analytics.speed_performance.filters.location_type,
          locations:
            analyticsState.analytics.speed_performance.filters.locations
        },
        controller.signal
      )

      if (
        selectedLandingPageId !== lastSelectedLandingPage ||
        currentRequestId !== requestCounterRef.current.speedPerformance
      ) {
        return
      }

      if (currentRequestId === requestCounterRef.current.speedPerformance) {
        if (response === null) {
          // Don't update state for aborted requests
          return
        }

        if (
          !response.countries?.world_wide ||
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

        // Get the first page data
        const pageKey = Object.keys(response.countries.world_wide)[0]
        const pageData = response.countries.world_wide[pageKey]

        if (!pageData) {
          analyticsDispatch({
            type: 'SET_SPEED_PERFORMACE_DATA',
            payload: {
              cumulativeData: null,
              datewiseData: []
            }
          })
          return
        }

        analyticsDispatch({
          type: 'SET_SPEED_PERFORMACE_DATA',
          payload: {
            cumulativeData: pageData['cumulative-data'] || null,
            datewiseData: pageData['datewise-data'] || []
          }
        })
      }
    } catch (error) {
      if (currentRequestId === requestCounterRef.current.speedPerformance) {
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
  }

  async function fetchClickStreamData() {
    const currentRequestId = ++requestCounterRef.current.clickStream

    cancelPreviousRequest('clickStream')
    const controller = new AbortController()
    abortControllersRef.current.clickStream = controller

    try {
      const response = await getClickStreamVisitDetails(
        {
          site_id: selectedLandingPage?.siteId || -1,
          ...analytics.clickStream.filters
        },
        controller.signal
      )

      if (
        selectedLandingPageId !== lastSelectedLandingPage ||
        currentRequestId !== requestCounterRef.current.clickStream
      ) {
        return
      }

      // Only process if this is still the latest request
      if (currentRequestId === requestCounterRef.current.clickStream) {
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
      }
    } catch (error) {
      if (currentRequestId === requestCounterRef.current.clickStream) {
        console.error('Error fetching click stream data:', error)
      }
    }
  }

  async function fetchUserBehaviourAnalysis() {
    const currentRequestId = ++requestCounterRef.current.userBehaviour

    cancelPreviousRequest('userBehaviour')
    const controller = new AbortController()
    abortControllersRef.current.userBehaviour = controller

    try {
      const response = await getUserBehaviourAnalysis(
        {
          site_id: selectedLandingPage?.siteId || -1,
          ...analytics.userBehaviourAnalysis.filters
        },
        controller.signal
      )
      if (
        selectedLandingPageId !== lastSelectedLandingPage ||
        currentRequestId !== requestCounterRef.current.userBehaviour
      ) {
        return
      }
      if (currentRequestId === requestCounterRef.current.userBehaviour) {
        if (response !== null && response?.length > 0) {
          analyticsDispatch({
            type: 'SET_USER_BEHAVIOUR_ANALYSIS_DATA',
            payload: response
          })
        } else {
          analyticsDispatch({
            type: 'SET_USER_BEHAVIOUR_ANALYSIS_DATA',
            payload: []
          })
        }
        analyticsDispatch({
          type: 'RESET_ALL_FETCHING_STATES'
        })
      }
    } catch (error) {
      if (currentRequestId === requestCounterRef.current.userBehaviour) {
        console.error('Error fetching user behaviour analysis:', error)
        analyticsDispatch({
          type: 'SET_USER_BEHAVIOUR_ANALYSIS_DATA',
          payload: []
        })
        analyticsDispatch({
          type: 'RESET_ALL_FETCHING_STATES'
        })
      }
    }
  }

  // async function fetchDropOffAnalysis() {
  //   const response = await getDropOffAnalysis({
  //     site_id: 2,
  //     funnel_id: 183,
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

  async function fetchPredictiveModeling() {
    const currentRequestId = ++requestCounterRef.current.predictiveModeling
    cancelPreviousRequest('predictiveModeling')
    const controller = new AbortController()
    abortControllersRef.current.predictiveModeling = controller

    try {
      const deviceTypeMapping = {
        [device_type.mobile]: 'smartphone',
        [device_type.desktop]: 'desktop',
        [device_type.tab]: 'tablet'
      }
      
      const response = await getPredictiveModeling(
        {
          site_id: selectedLandingPage?.siteId || -1,
          metric: analytics.predictive_modeling.filters.kpi || 'nb_visits',
          forecast_days:
            analytics.predictive_modeling.filters.forecast_days || 30,
          date_range:
            analytics.predictive_modeling.filters.date_range || 'last30',
          region: analytics.predictive_modeling.filters.region || '',
          period: analytics.predictive_modeling.filters.period || 'last month',
          device_type:
            deviceTypeMapping[
              analytics.predictive_modeling.filters.device_type as device_type
            ] || 'all',
          traffic_source:
            analytics.predictive_modeling.filters.traffic_source || 'all',
          location_type:
            analytics.predictive_modeling.filters.location_type || '',
          locations: analytics.predictive_modeling.filters.locations || []
        },
        controller.signal
      )

      if (
        selectedLandingPageId !== lastSelectedLandingPage ||
        currentRequestId !== requestCounterRef.current.predictiveModeling
      ) {
        return
      }

      if (currentRequestId === requestCounterRef.current.predictiveModeling) {
        if (response !== null) {
          analyticsDispatch({
            type: 'SET_PREDICTIVE_MODELING_DATA',
            payload: response
          })
        } else {
          analyticsDispatch({
            type: 'SET_PREDICTIVE_MODELING_DATA',
            payload: {
              historical_data: [],
              predicted_data: []
            }
          })
        }
      }
    } catch (error) {
      if (currentRequestId === requestCounterRef.current.predictiveModeling) {
        console.error('Error fetching predictive modeling data:', error)
        analyticsDispatch({
          type: 'SET_PREDICTIVE_MODELING_DATA',
          payload: {
            historical_data: [],
            predicted_data: []
          }
        })
      }
    }
  }

  async function fetchRegionalMap() {
    const currentRequestId = ++requestCounterRef.current.regionalMap

    cancelPreviousRequest('regionalMap')
    const controller = new AbortController()
    abortControllersRef.current.regionalMap = controller

    try {
      const data = await getRegionalMapData(
        {
          site_id: selectedLandingPage?.siteId || -1,
          ...analytics.reginalMap.filters
        },
        controller.signal
      )

      if (
        selectedLandingPageId !== lastSelectedLandingPage ||
        currentRequestId !== requestCounterRef.current.regionalMap
      ) {
        return
      }

      if (currentRequestId === requestCounterRef.current.regionalMap) {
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
    } catch (error) {
      if (currentRequestId === requestCounterRef.current.regionalMap) {
        console.error('Error fetching regional map data:', error)
        analyticsDispatch({
          type: 'SET_REGIONAL_MAP_DATA',
          payload: []
        })
      }
    }
  }

  async function fetchDropOffPercentage() {
    const currentRequestId = ++requestCounterRef.current.dropOffPercentage

    cancelPreviousRequest('dropOffPercentage')
    const controller = new AbortController()
    abortControllersRef.current.dropOffPercentage = controller

    try {
      const response = await getDropOffPercentage(
        {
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
        },
        controller.signal
      )

      if (
        selectedLandingPageId !== lastSelectedLandingPage ||
        currentRequestId !== requestCounterRef.current.dropOffPercentage
      ) {
        return
      }

      if (currentRequestId === requestCounterRef.current.dropOffPercentage) {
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
      }
    } catch (error) {
      if (currentRequestId === requestCounterRef.current.dropOffPercentage) {
        console.error('Error fetching drop off percentage data:', error)
        analyticsDispatch({
          type: 'SET_DROP_OFF_PERCENTAGE_DATA',
          payload: null
        })
        analyticsDispatch({
          type: 'SET_DROP_OFF_ANALYSIS_DATA',
          payload: []
        })
      }
    }
  }

  const fetchAllAnalytics = useCallback(async () => {
    const currentRequestId = ++requestCounterRef.current.analytics

    // Add these lines:
    cancelPreviousRequest('analytics')
    const controller = new AbortController()
    abortControllersRef.current.analytics = controller

    setIsFetching(true)

    try {
      if (selectedLandingPage) {
        // If fetchAnalytics supports signal parameter, add it here
        const { heatmapViewUrl, iframe_url } = await fetchAnalytics(
          selectedLandingPage.siteId,
          analyticsState.analytics.dropOffPercentage.filters?.funnel_id
            ?.siteHsrId,
          analyticsState.analytics.reginalMap.filters.period
          // controller.signal  // If fetchAnalytics accepts signal
        )

        if (
          selectedLandingPageId !== lastSelectedLandingPage ||
          currentRequestId !== requestCounterRef.current.analytics
        ) {
          return
        }

        // Only update state if this is still the latest request
        if (currentRequestId !== requestCounterRef.current.analytics) {
          return // A newer request has been made, bail out
        }

        analyticsDispatch({
          type: 'SET_IFRAMES',
          payload: {
            heat_map: heatmapViewUrl,
            countries_regional_map: iframe_url
          }
        })
      }
    } catch (error) {
      if (currentRequestId === requestCounterRef.current.analytics) {
        console.error('Error fetching analytics:', error)
      }
    } finally {
      if (currentRequestId === requestCounterRef.current.analytics) {
        setIsFetching(false)
      }
    }
  }, [selectedLandingPageId, analytics.reginalMap.filters])

  useEffect(() => {
    if (
      landingPages.pages.length <= 0 &&
      fetchLandings &&
      !landingPages.isFetched
    )
      fetchLandings()
  }, [fetchLandings])

  // useEffect(() => {
  //   if (selectedLandingPageId) {
  //     fetchAllAnalytics()
  //   }
  // }, [fetchAllAnalytics])

  useEffect(() => {
    if (selectedLandingPageId === lastSelectedLandingPage) {
      fetchClickStreamData()
    }
  }, [
    analytics.clickStream.filters,
    selectedLandingPageId,
    lastSelectedLandingPage
  ])

  useEffect(() => {
    if (selectedLandingPageId === lastSelectedLandingPage) {
      fetchSpeedPerformanceAnalytics()
    }
  }, [
    analytics.speed_performance.filters,
    selectedLandingPageId,
    lastSelectedLandingPage
  ])

  useEffect(() => {
    if (selectedLandingPageId === lastSelectedLandingPage) {
      fetchUserBehaviourAnalysis()
    }
  }, [
    analytics.userBehaviourAnalysis.filters,
    selectedLandingPageId,
    lastSelectedLandingPage
  ])

  // useEffect(() => {
  //   if (selectedLandingPageId) {
  //     fetchDropOffAnalysis()
  //   }
  // }, [analytics.dropDownAnalysis.filters, selectedLandingPageId])

  useEffect(() => {
    if (selectedLandingPageId === lastSelectedLandingPage) {
      fetchRegionalMap()
    }
  }, [
    selectedLandingPageId,
    analytics.reginalMap.filters,
    lastSelectedLandingPage
  ])

  useEffect(() => {
    if (selectedLandingPageId === lastSelectedLandingPage) {
      fetchPredictiveModeling()
    }
  }, [
    selectedLandingPageId,
    analytics.predictive_modeling.filters,
    lastSelectedLandingPage
  ])

  useEffect(() => {
    if (
      selectedLandingPageId === lastSelectedLandingPage &&
      analyticsState.analytics.dropOffPercentage.filters?.funnel_id
    ) {
      fetchDropOffPercentage()
      fetchAllAnalytics()
    }
  }, [
    analytics.dropOffPercentage.filters,
    selectedLandingPageId,
    lastSelectedLandingPage
  ])

  return {
    isFetchingIframes: isFetching,
    handleSelectedlandingPageIdChange,
    fetchMoreLandings,
    totalLandings: landingPages.totalLandings,
    isFetchingLandingPages: isloadMore
  }
}

export default useFetchAnalytics
