import { useAnalytics } from '@/context/analytics-context/AnalyticsContext';
import { ExtendedLandingPage, funnelObj } from '@/context/analytics-context/types';
import {
  getDropOffAnalysisByTrafficType,
  getDropOffAnalysisByVisitorType,
  // getDropOffOverTime,
  // getUserBehaviourHoverEngagement,
  // getClickStreamVisitDetails,
  // getDropOffPercentage
} from '@/lib/client-services';
// import { device_type } from '@/context/analytics-context/types';
import { createClient } from '@/utils/supabase/client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { getLandingPageFromLocalStorage, upsertObjectImmutable } from '@/utils/utils';
import { getUserData } from '@/app/(main)/agency/(auth)/helper';
import { getAllLandingPages } from '@/lib/landing-service';

const useFetchDropOffAnalytics = () => {
  const parsedLandingPageObject = getLandingPageFromLocalStorage();
  const { analyticsState, analyticsDispatch } = useAnalytics();
  const { selectedLandingPageId, landingPages, analytics } = analyticsState;
  const supabase = createClient();
  const [hasMore, setHasMore] = useState(true);
  const [isloadMore, setIsloadMore] = useState(false);
  const [lastSelectedLandingPage, setLastSelectedLandingPage] = useState<string | null>(null);

  const requestCounterRef = useRef<Record<string, number>>({
    dropOffOverTime: 0,
    trafficType: 0,
    visitorType: 0,
    hoverEngagement: 0,
    clickStream: 0,
    dropOffPercentage: 0,
    analytics: 0
  });

  const abortControllersRef = useRef<Record<string, AbortController | null>>({
    dropOffOverTime: null,
    trafficType: null,
    visitorType: null,
    hoverEngagement: null,
    clickStream: null,
    dropOffPercentage: null,
    analytics: null
  });

  const requestQueueRef = useRef<Array<() => Promise<void>>>([]);
  const processingRequestRef = useRef(false);
  const requestTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const selectedLandingPage = landingPages.pages.find(
        landingpage => landingpage.landingPageId === selectedLandingPageId
      )

  const cancelPreviousRequest = (type: string) => {
    if (abortControllersRef.current[type]) {
      abortControllersRef.current[type]?.abort();
      abortControllersRef.current[type] = null;
    }
  };

  const cancelAllPendingRequests = () => {
    Object.keys(abortControllersRef.current).forEach(cancelPreviousRequest);
    requestQueueRef.current = [];
    if (requestTimeoutRef.current) {
      clearTimeout(requestTimeoutRef.current);
      requestTimeoutRef.current = null;
    }
  };
  const processQueue = useCallback(async () => {
    if (processingRequestRef.current || requestQueueRef.current.length === 0) return;
    processingRequestRef.current = true;
    try {
      const next = requestQueueRef.current.shift();
      if (next) await next();
    } finally {
      processingRequestRef.current = false;
      setTimeout(() => processQueue(), 200);
    }
  }, []);

  const queueRequest = useCallback((fn: () => Promise<void>) => {
    requestQueueRef.current.push(fn);
    processQueue();
  }, [processQueue]);

  const handleSelectedlandingPageIdChange = useCallback((id: string) => {
    if (requestTimeoutRef.current) clearTimeout(requestTimeoutRef.current);
    cancelAllPendingRequests();

    const selected = landingPages.pages.find(page => page.landingPageId === id);
    const firstSubPage = selected?.Page?.[0];
    if (selected){
      localStorage.setItem('landingPage', JSON.stringify(selected));

    }
    if (firstSubPage) {
      analyticsDispatch({
        type: 'UPDATE_FUNNEL_ID_FILTER',
        payload: { funnel_id: firstSubPage }
      });
    }

    analyticsDispatch({
      type: 'SELECT_LANDING_PAGE',
      payload: { selectedLandingpageId: id }
    });

    Object.keys(requestCounterRef.current).forEach(key => requestCounterRef.current[key]++);
    setLastSelectedLandingPage(id);

    requestTimeoutRef.current = setTimeout(() => {
      if (lastSelectedLandingPage !== id) return;

      // queueRequest(fetchDropOffOverTime);
      queueRequest(fetchDropOffByTrafficType);
      queueRequest(fetchDropOffByVisitorType);
      // queueRequest(fetchDropOffPercentage);
      // queueRequest(fetchClickStreamData);
      // queueRequest(fetchUserBehaviourHoverEngagement);
      // queueRequest(fetchAllAnalytics);
    }, 300);
  }, [landingPages.pages, lastSelectedLandingPage]);


  const setEmptyState = (type: string) => {
    switch (type) {
      case 'trafficType':
        analyticsDispatch({
          type: 'SET_DROP_OFF_ANALYSIS_BY_TRAFFIC_TYPE_DATA',
          payload: {
            traffic_sources: [],
            total_exit_count: 0
          }
        })
        break
      case 'visitorType':
        analyticsDispatch({
          type: 'SET_DROP_OFF_ANALYSIS_BY_VISITOR_TYPE_DATA',
          payload: {
            visitor_types: [],
            total_exit_count: 0
          }
        })
        break
      case 'dropOffOverTime':
        analyticsDispatch({
          type: 'SET_DROP_OFF_OVER_TIME_DATA',
          payload: null
        })
        break
      case 'hoverEngagement':
        analyticsDispatch({
          type: 'SET_USER_BEHAVIOUR_HOVER_ENGAGEMENT_DATA',
          payload: {
            nb_of_users: 0,
            avg_duration_on_page: 0,
            nb_of_actions: 0
          }
        })
        break
      case 'dropOffPercentage':
        analyticsDispatch({
          type: 'SET_DROP_OFF_PERCENTAGE_DATA',
          payload: null
        })
        analyticsDispatch({
          type: 'SET_DROP_OFF_ANALYSIS_DATA',
          payload: []
        })
        break
    }
  }


  // const fetchDropOffOverTime = async () => {
  //   const key = 'dropOffOverTime';
  //   const currentId = ++requestCounterRef.current[key];
  //   cancelPreviousRequest(key);
  //   const controller = new AbortController();
  //   abortControllersRef.current[key] = controller;

  //   try {
     
  //     const response = await getDropOffOverTime({
  //     site_id: selectedLandingPage?.siteId || -1,
  //     period: analyticsState.analytics.dropOffOverTime.filters.period,
  //     device_type:
  //     (analyticsState.analytics.dropOffOverTime.filters.device_type ??
  //       'desktop') as device_type,
  //     traffic_source:
  //       analyticsState.analytics.dropOffOverTime.filters.traffic_source,
  //     user_segment:
  //       analyticsState.analytics.dropOffOverTime.filters.user_segment,
  //     kpi: analyticsState.analytics.dropOffOverTime.filters.kpi
  //   }, controller.signal)
  //     if (currentId === requestCounterRef.current[key]) {
  //       analyticsDispatch({ type: 'SET_DROP_OFF_OVER_TIME_DATA', payload: response });
  //     }
  //   } catch (error) {
  //     if (currentId === requestCounterRef.current[key]) console.error('DropOffOverTime error:', error);
  //     setEmptyState('dropOffOverTime')
  //   }
  // };

  const fetchDropOffByTrafficType = async () => {
    const key = 'trafficType';
    const currentId = ++requestCounterRef.current[key];
    cancelPreviousRequest(key);
    const controller = new AbortController();
    abortControllersRef.current[key] = controller;

    try {

      const response = await getDropOffAnalysisByTrafficType({
      site_id: selectedLandingPage?.siteId || -1,
      period: analyticsState?.analytics?.dropOffByTrafficType?.filters?.period,
      device_type:
        analyticsState.analytics.dropOffByTrafficType.filters.device_type
    }, controller.signal)
      if (currentId === requestCounterRef.current[key]) {
        analyticsDispatch({ type: 'SET_DROP_OFF_ANALYSIS_BY_TRAFFIC_TYPE_DATA', payload: response });
      }
    } catch (error) {
      if (currentId === requestCounterRef.current[key]) console.error('TrafficType error:', error);
      setEmptyState('trafficType')
    }
  };

  const fetchDropOffByVisitorType = async () => {
    const key = 'visitorType';
    const currentId = ++requestCounterRef.current[key];
    cancelPreviousRequest(key);
    const controller = new AbortController();
    abortControllersRef.current[key] = controller;

    try {
      const response = await getDropOffAnalysisByVisitorType({
      site_id: selectedLandingPage?.siteId || -1,
      period: analyticsState.analytics.dropOffByVisitorType.filters.period,
      device_type:
        analyticsState.analytics.dropOffByVisitorType.filters.device_type
    }, controller.signal)
      if (currentId === requestCounterRef.current[key]) {
        analyticsDispatch({ type: 'SET_DROP_OFF_ANALYSIS_BY_VISITOR_TYPE_DATA', payload: response });
      }
    } catch (error) {
      if (currentId === requestCounterRef.current[key]) console.error('VisitorType error:', error);
      setEmptyState('visitorType')
    }
  };

  // const fetchDropOffPercentage = async () => {
  //   const key = 'dropOffPercentage';
  //   const currentId = ++requestCounterRef.current[key];
  //   cancelPreviousRequest(key);
  //   const controller = new AbortController();
  //   abortControllersRef.current[key] = controller;

  //   try {

  //         const response = await getDropOffPercentage({
  //     site_id: selectedLandingPage?.siteId || -1,
  //     funnel_id:
  //       analyticsState.analytics.dropOffPercentage.filters?.funnel_id
  //         ?.funnelId || -1,
  //     period: analyticsState.analytics.dropOffPercentage.filters.period,
  //     device_type:
  //       analyticsState.analytics.dropOffPercentage.filters.device_type,
  //     traffic_source:
  //       analyticsState.analytics.dropOffPercentage.filters.traffic_source,
  //     user_segment:
  //       analyticsState.analytics.dropOffPercentage.filters.user_segment,
  //     kpi: analyticsState.analytics.dropOffPercentage.filters.kpi
  //   }, controller.signal)
  //     if (response !== null && currentId === requestCounterRef.current[key]) {
  //       analyticsDispatch({ type: 'SET_DROP_OFF_PERCENTAGE_DATA', payload: response });
  //       analyticsDispatch({ type: 'SET_DROP_OFF_ANALYSIS_DATA', payload: response });
  //     }
  //   } catch (error) {
  //     if (currentId === requestCounterRef.current[key]) console.error('DropOffPercentage error:', error);
  //     setEmptyState('dropOffPercentage')
  //   }
  // };

  // const fetchClickStreamData = async () => {
  //   const key = 'clickStream';
  //   const currentId = ++requestCounterRef.current[key];
  //   cancelPreviousRequest(key);
  //   const controller = new AbortController();
  //   abortControllersRef.current[key] = controller;

  //   try {
  //     const response = await getClickStreamVisitDetails({
  //       site_id: selectedLandingPage?.siteId,
  //       ...analytics.clickStream.filters
  //     }, controller.signal);
  //     if (response !== null && currentId === requestCounterRef.current[key]) {
  //       analyticsDispatch({ type: 'SET_CLICK_STREAM_ANALYTICS_DATA', payload: { clickStreamAnalyticData: response } });
  //     }
  //   } catch (error) {
  //     if (currentId === requestCounterRef.current[key]) console.error('ClickStream error:', error);
  //   }
  // };

  // const fetchUserBehaviourHoverEngagement = async () => {
  //   const key = 'hoverEngagement';
  //   const currentId = ++requestCounterRef.current[key];
  //   cancelPreviousRequest(key);
  //   const controller = new AbortController();
  //   abortControllersRef.current[key] = controller;

  //   try {
  //     const response = await getUserBehaviourHoverEngagement({
  //       site_id: selectedLandingPage?.siteId,
  //       ...analytics.userBehaviourAnalysisHoverEngagement.filters
  //     }, controller.signal);
  //     if (response !== null && currentId === requestCounterRef.current[key]) {
  //       analyticsDispatch({ type: 'SET_USER_BEHAVIOUR_HOVER_ENGAGEMENT_DATA', payload: response });
  //     }
  //   } catch (error) {
  //     if (currentId === requestCounterRef.current[key]) console.error('HoverEngagement error:', error);
  //     setEmptyState('hoverEngagement')
  //   }
  // };

  // const fetchAllAnalytics = async () => {
  //   const key = 'analytics';
  //   const currentId = ++requestCounterRef.current[key];
  //   cancelPreviousRequest(key);
  //   const controller = new AbortController();
  //   abortControllersRef.current[key] = controller;

  //   try {
  //     const selected = landingPages.pages.find(lp => lp.landingPageId === selectedLandingPageId);
  //     if (!selected) return;

  //     const { heatmapViewUrl, iframe_url } = await fetchAnalytics(
  //       selected.siteId,
  //       analytics.dropOffPercentage.filters?.funnel_id?.siteHsrId,
  //       analytics.reginalMap.filters.period
  //     );

  //     if (currentId === requestCounterRef.current[key]) {
  //       analyticsDispatch({
  //         type: 'SET_IFRAMES',
  //         payload: { heat_map: heatmapViewUrl, countries_regional_map: iframe_url }
  //       });
  //     }
  //   } catch (error) {
  //     if (currentId === requestCounterRef.current[key]) 
  //       console.error('Analytics error:', error);
  //   } 
  // };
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
        if (parsedLandingPageObject) {
          const totalLandingAfter = upsertObjectImmutable(landingPages.pages, parsedLandingPageObject, "siteId");
          analyticsDispatch({
            type: 'APPEND_LANDINGS',
            payload: {
              pages: totalLandingAfter.map(page => ({
                ...page,
                subAccountId: page.subAccountId || ''
              })),
              pageNumber: landingPages.pageNumber,
              totalLandings: 0
            }
          })
        }else {
                  analyticsDispatch({
          type: 'APPEND_LANDINGS',
          payload: {
            pages: landingPages.pages,
            pageNumber: landingPages.pageNumber,
            totalLandings: 0
          }
        })
        }

      } else {
        if (parsedLandingPageObject) {
          const concateLanding = [...landingPages.pages, ...landings]
          const totalLandingAfter = upsertObjectImmutable(
            concateLanding as ExtendedLandingPage[], 
            parsedLandingPageObject as ExtendedLandingPage, 
            "siteId"
          );


          analyticsDispatch({
            type: 'APPEND_LANDINGS',
            payload: {
              pages: totalLandingAfter.map(page => ({
                ...page,
                subAccountId: page.subAccountId || ''
              })),
              pageNumber: landingPages.pageNumber + 1,
              totalLandings: totalCount
            }
          })
        }else {
          analyticsDispatch({
            type: 'APPEND_LANDINGS',
            payload: {
              pages: [...landingPages.pages, ...landings],
              pageNumber: landingPages.pageNumber + 1,
              totalLandings: totalCount
            }
          })
        }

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
        const user =getUserData();

        const { landings, totalCount } = await getAllLandingPages(
          true,
          1,
          5
        )
    
        if (landings.length > 0) {
          if (parsedLandingPageObject) {
            const totalLandingAfter = upsertObjectImmutable(landings as ExtendedLandingPage[], parsedLandingPageObject, "siteId");
            analyticsDispatch({
              type: 'SELECT_LANDING_PAGE',
              payload: { selectedLandingpageId: parsedLandingPageObject.landingPageId }
            })
            analyticsDispatch({
              type: 'SAVE_LANDINGS',
              payload: { pages: totalLandingAfter.map(page => ({
                ...page,
                subAccountId: page.subAccountId || ''
              })), pageNumber: 2, totalLandings: totalCount }
            })
            if (
              !analytics.dropOffPercentage.filters?.funnel_id?.pageId &&
              Array.isArray(parsedLandingPageObject?.Page) &&
              parsedLandingPageObject?.Page?.length > 0
            ) {
              analyticsDispatch({
                type: 'UPDATE_FUNNEL_ID_FILTER',
                payload: {
                  funnel_id: {
                    ...parsedLandingPageObject?.Page?.[0] as funnelObj,
                    aiEnhanced: landings?.[0]?.Page?.[0]?.aiEnhanced || false
                  }
                }
              })
            }
          }else {
            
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
          }
         
        } else {
          analyticsDispatch({
            type: 'SAVE_LANDINGS',
            payload: { pages: [], pageNumber: 1, totalLandings: totalCount }
          })
        }
      }, [supabase.auth])
    

    useEffect(() => {
    if (!landingPages.isFetched) {
      fetchLandings()
    }
  }, [fetchLandings])

  
  // useEffect(() => {
  //   if (
  //     selectedLandingPageId &&
  //     analytics.userBehaviourAnalysisHoverEngagement.filters?.funnel_id?.pageId
  //   ) {
  //     fetchUserBehaviourHoverEngagement()
  //     fetchAllAnalytics()
  //   }
  // }, [analytics.userBehaviourAnalysisHoverEngagement.filters])

  useEffect(() => {
    if (!landingPages.isFetched) {
      fetchMoreLandings()
    }
  }, [fetchMoreLandings])

  // useEffect(() => {
  //   if (selectedLandingPageId) {
  //     fetchClickStreamData()
  //   }
  // }, [analytics.clickStream.filters, selectedLandingPageId])

  // useEffect(() => {
  //   if (selectedLandingPageId) {
  //     fetchDropOffAnalysis()
  //   }
  // }, [analytics.dropDownAnalysis.filters, selectedLandingPageId])

  // useEffect(() => {
  //   if (selectedLandingPageId) {
  //     fetchDropOffOverTime()
  //   }
  // }, [analytics.dropOffOverTime.filters, selectedLandingPageId])

  useEffect(() => {
    if (selectedLandingPageId) {
      fetchDropOffByTrafficType()
    }
  }, [analytics.dropOffByTrafficType.filters, selectedLandingPageId])

  useEffect(() => {
    if (selectedLandingPageId) {
      fetchDropOffByVisitorType()
    }
  }, [analytics.dropOffByVisitorType.filters, selectedLandingPageId])

  // useEffect(() => {
  //   if (
  //     selectedLandingPageId &&
  //     analyticsState.analytics.dropOffPercentage.filters?.funnel_id?.pageId
  //   ) {
  //     fetchDropOffPercentage()
  //   }
  // }, [analytics.dropOffPercentage.filters])

  useEffect(() => {
    if (
      selectedLandingPageId &&
      analytics.userBehaviourAnalysisHoverEngagement.filters?.funnel_id?.pageId
    ) {
      // queueRequest(fetchDropOffOverTime);
      queueRequest(fetchDropOffByTrafficType);
      queueRequest(fetchDropOffByVisitorType);
      // queueRequest(fetchDropOffPercentage);
      // queueRequest(fetchClickStreamData);
      // queueRequest(fetchUserBehaviourHoverEngagement);
      // queueRequest(fetchAllAnalytics);
    }
  }, [selectedLandingPageId]);

  // return {
  //   handleSelectedlandingPageIdChange,
  //   fetchMoreLandings,
  //   totalLandings: landingPages.totalLandings,
  //   isFetchingLandingPages: isloadMore,
  //   isFetching
  // };

    return {
    handleSelectedlandingPageIdChange,
    fetchMoreLandings,
    totalLandings: landingPages.totalLandings,
    isFetchingLandingPages: isloadMore
  }
};

export default useFetchDropOffAnalytics;
