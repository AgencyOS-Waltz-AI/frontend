import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { getPredictiveModeling } from '@/lib/services'
import { createClient } from '@/utils/supabase/client'
import { useCallback, useEffect, useState } from 'react'
import { device_type } from '@/context/analytics-context/types'
import { getAllLandingPages } from '@/lib/landing-service'
import { getUserData } from '@/app/(main)/agency/(auth)/helper'

const useFetchPredictiveModeling = () => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { selectedLandingPageId, landingPages, analytics } = analyticsState
  const supabase = createClient()
  const [hasMore, setHasMore] = useState(true)
  const [isloadMore, setIsloadMore] = useState(false)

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
        landings[0]?.Page &&
        Array.isArray(landings[0]?.Page) &&
        landings[0]?.Page?.length > 0
      ) {
        analyticsDispatch({
          type: 'UPDATE_FUNNEL_ID_FILTER',
          payload: {
            funnel_id: {
              ...landings[0]?.Page?.[0],
              aiEnhanced: landings[0]?.Page?.[0]?.aiEnhanced || false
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

  async function fetchPredictiveModeling() {
    // const getPeriodDays = (period: string) => {
    //   switch (period) {
    //     case 'last7':
    //     case 'last 7 days':
    //       return 7
    //     case 'last30':
    //     case 'last month':
    //       return 30
    //     default:
    //       return 30
    //   }
    // }

    // const days = getPeriodDays(analytics.predictive_modeling.filters.period)

    const deviceTypeMapping = {
      [device_type.mobile]: 'smartphone',
      [device_type.desktop]: 'desktop',
      [device_type.tab]: 'tablet'
    }

    const response = await getPredictiveModeling({
      // site_id: selectedLandingPage?.siteId || -1,
      // ...analytics.predictive_modeling.filters,
      // date_range: days,
      // forecast_days: days

      site_id: selectedLandingPage?.siteId || -1,
      metric: analytics.predictive_modeling.filters.kpi || 'nb_visits',
      forecast_days: 15,
      date_range: 'last15',
      region: '',
      device_type:
        deviceTypeMapping[
          analytics.predictive_modeling.filters.device_type as device_type
        ] || 'all',
      traffic_source:
        analytics.predictive_modeling.filters.traffic_source || 'all',
      location_type: analytics.predictive_modeling.filters.location_type || '',
      locations: analytics.predictive_modeling.filters.locations || [],
      period: analytics.predictive_modeling.filters.period
    })
    // console.log('predictive modeling response', response)

    if (response !== null) {
      analyticsDispatch({
        type: 'SET_PREDICTIVE_MODELING_DATA',
        payload: response
      })
    } else {
      analyticsDispatch({
        type: 'SET_PREDICTIVE_MODELING_DATA',
        payload: null
      })
    }
    analyticsDispatch({
      type: 'RESET_ALL_FETCHING_STATES'
    })
  }

  useEffect(() => {
    if (!landingPages.isFetched) {
      fetchLandings()
    }
  }, [fetchLandings, landingPages.isFetched])

  useEffect(() => {
    if (selectedLandingPageId) {
      fetchPredictiveModeling()
    }
  }, [analytics.predictive_modeling.filters, selectedLandingPageId])

  return {
    handleSelectedlandingPageIdChange,
    fetchMoreLandings,
    totalLandings: landingPages.totalLandings,
    isFetchingLandingPages: isloadMore
  }
}

export default useFetchPredictiveModeling
// import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
// import { getAllLandings } from '@/lib/queries'
// import { getPredictiveModeling } from '@/lib/services'
// import { createClient } from '@/utils/supabase/client'
// import { useCallback, useEffect } from 'react'

// const useFetchPredictiveModeling = () => {
//   const { analyticsState, analyticsDispatch } = useAnalytics()
//   const { selectedLandingPageId, landingPages } = analyticsState
//   const supabase = createClient()

//   const selectedLandingPage = landingPages.pages.find(
//     landingpage => landingpage.landingPageId === selectedLandingPageId
//   )
//   console.log(selectedLandingPage)

//   const handleSelectedlandingPageIdChange = (selectedLandingPageId: string) => {
//     analyticsDispatch({
//       type: 'SELECT_LANDING_PAGE',
//       payload: { selectedLandingpageId: selectedLandingPageId }
//     })
//   }

//   const fetchLandings = useCallback(async () => {
//     const { data: user } = await supabase.auth.getUser()
//     const landings = await getAllLandings(user.user?.email || '')
//     if (landings.length > 0)
//       analyticsDispatch({
//         type: 'SELECT_LANDING_PAGE',
//         payload: { selectedLandingpageId: landings[0].landingPageId }
//       })
//     analyticsDispatch({ type: 'SAVE_LANDINGS', payload: { pages: landings } })
//   }, [supabase.auth])

//   const fetchPredictiveModeling = async () => {
//     const data = await getPredictiveModeling({
//       site_id: selectedLandingPage?.siteId || -1,
//       kpi: 'nb_visits',
//       forecast_days: 15,
//       date_range: 15,
//       region: ''
//     })
//     if (data !== null) {
//       analyticsDispatch({
//         type: 'SET_PREDICTIVE_MODELING_DATA',
//         payload: data
//       })
//     } else {
//       analyticsDispatch({
//         type: 'SET_PREDICTIVE_MODELING_DATA',
//         payload: {
//           forecast_days: 0,
//           last_trained: '',
//           metric: '',
//           predictions: []
//         }
//       })
//     }
//   }

//   useEffect(() => {
//     if (!landingPages.isFetched) {
//       fetchLandings()
//     }
//   }, [fetchLandings])

//   useEffect(() => {
//     if (selectedLandingPageId) {
//       fetchPredictiveModeling()
//     }
//   }, [selectedLandingPageId])

//   return { handleSelectedlandingPageIdChange }
// }

// export default useFetchPredictiveModeling
