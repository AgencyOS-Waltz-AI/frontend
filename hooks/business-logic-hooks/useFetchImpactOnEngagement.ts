import { getUserData } from '@/app/(main)/agency/(auth)/helper'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import {
  ContinentUserImpatchOnEngagementData,
  Graph
} from '@/context/analytics-context/types'
import { ImpactOnUserEngagementCumulativeData } from '@/context/analytics-context/types'
import { getAllLandingPages } from '@/lib/landing-service'
// import { Graph } from '@/context/analytics-context/types'
import { getPageImpactOnUserEngagement } from '@/lib/services'
import { createClient } from '@/utils/supabase/client'
import { useCallback, useEffect, useState } from 'react'

const useFetchImpactOnEngagement = () => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { selectedLandingPageId, landingPages, analytics } = analyticsState
  const supabase = createClient()
  const [hasMore, setHasMore] = useState(true)
  const [isloadMore, setIsloadMore] = useState(false)
  const [isFetching, setIsFetching] = useState(false)

  const selectedLandingPage = landingPages.pages.find(
    landingpage => landingpage.landingPageId === selectedLandingPageId
  )

  const handleSelectedlandingPageIdChange = (selectedLandingPageId: string) => {
    analyticsDispatch({
      type: 'SELECT_LANDING_PAGE',
      payload: { selectedLandingpageId: selectedLandingPageId }
    })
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

  // async function fetchImpactOnEngagement() {
  //   try {
  //     const response = (await getPageImpactOnUserEngagement({
  //       site_id: selectedLandingPage?.siteId || -1,
  //       ...analytics.impact_on_user_engagement.filters
  //     })) as ImpactOnUserEngagementResponse | null
  //     console.log('impact on user engagement response', response)
  //     if (response?.countries?.world_wide) {
  //       const pageKey = Object.keys(response.countries.world_wide)[0]
  //       const data = response.countries.world_wide[pageKey]

  //       analyticsDispatch({
  //         type: 'SET_IMPACT_ON_USER_ENGAGEMENT_DATA',
  //         payload: {
  //           graph: data.graph || [],
  //           cumulativeData: data.cumulative_data || null
  //         }
  //       })
  //     } else {
  //       analyticsDispatch({
  //         type: 'SET_IMPACT_ON_USER_ENGAGEMENT_DATA',
  //         payload: {
  //           graph: [],
  //           cumulativeData: null
  //         }
  //       })
  //     }
  //   } catch (error) {
  //     console.error('Error fetching impact on engagement:', error)
  //     analyticsDispatch({
  //       type: 'SET_IMPACT_ON_USER_ENGAGEMENT_DATA',
  //       payload: {
  //         graph: [],
  //         cumulativeData: null
  //       }
  //     })
  //   }
  // }

  const countryToContinentMap: Record<string, string> = {
    India: 'Asia',
    Pakistan: 'Asia',
    China: 'Asia',
    Canada: 'North America',
    USA: 'North America',
    Mexico: 'North America',
    Brazil: 'South America',
    Argentina: 'South America',
    Germany: 'Europe',
    France: 'Europe',
    Australia: 'Australia',
    'South Africa': 'Africa',
    Nigeria: 'Africa'
    // Add more countries as needed
  }

  const processedfetchImpactOnEngagementData = (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    response: any,
    locationType: 'country' | 'state' | 'city' | 'continent' | ''
  ) => {
    const locationKey =
      locationType === 'country' || 'continent'
        ? 'countries'
        : locationType === 'state'
          ? 'states'
          : locationType === 'city'
            ? 'cities'
            : null

    if (
      !locationKey ||
      !response?.[locationKey] ||
      Object.keys(response[locationKey]).length === 0
    ) {
      return []
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const locationData = {} as any

    for (const location in response[locationKey]) {
      const locationName =
        locationType === 'continent'
          ? countryToContinentMap[location] || 'Other'
          : location // Default to "Other"

      if (!locationData[locationName]) {
        locationData[locationName] = {
          cumulative_data: null,
          graph: []
        }
      }

      const pages = response.countries[location]

      for (const page in pages) {
        const pageData = pages[page]

        if (
          pageData.cumulative_data &&
          !locationData[locationName].cumulative_data
        ) {
          locationData[locationName].cumulative_data = pageData.cumulative_data
        }

        if (pageData.graph) {
          locationData[locationName].graph.push(...pageData.graph)
        }
      }
    }
    return {
      continents: Object.keys(locationData).map(continent => ({
        [continent]: locationData[continent]
      }))
    }
  }

  async function fetchImpactOnEngagement() {
    setIsFetching(true)
    try {
      const response = await getPageImpactOnUserEngagement({
        site_id: selectedLandingPage?.siteId || -1,
        ...analytics.impact_on_user_engagement.filters,
        location_type:
          analytics.impact_on_user_engagement.filters.location_type ===
          'continent'
            ? 'country'
            : analytics.impact_on_user_engagement.filters.location_type
      })

      let processedData

      if (
        response?.countries?.world_wide &&
        Object.keys(response.countries.world_wide).length > 0
      ) {
        const pageKey = Object.keys(response.countries.world_wide)[0]
        const data = response.countries.world_wide[pageKey] as {
          label: string
          cumulative_data: ImpactOnUserEngagementCumulativeData
          graph: Graph[]
        }

        analyticsDispatch({
          type: 'SET_IMPACT_ON_USER_ENGAGEMENT_DATA',
          payload: {
            graph: data.graph || [],
            cumulativeData: data.cumulative_data || null
          }
        })
      } else {
        processedData =
          (processedfetchImpactOnEngagementData(
            response,
            analytics?.impact_on_user_engagement?.filters?.location_type as
              | 'country'
              | 'state'
              | 'city'
              | 'continent'
              | ''
          ) as { continents: ContinentUserImpatchOnEngagementData[] }) || []
        analyticsDispatch({
          type: 'SET_IMPACT_ON_USER_ENGAGEMENT_DATA',
          payload: {
            graph: [],
            cumulativeData: null,
            continents: processedData.continents
          }
        })
      }
      setIsFetching(false)

      // if (response?.countries?.world_wide) {
      //   const pageKey = Object.keys(response.countries.world_wide)[0]
      //   const data = response.countries.world_wide[pageKey] as {
      //     label: string
      //     cumulative_data: ImpactOnUserEngagementCumulativeData
      //     graph: Graph[]
      //   }

      //   analyticsDispatch({
      //     type: 'SET_IMPACT_ON_USER_ENGAGEMENT_DATA',
      //     payload: {
      //       graph: data.graph || [],
      //       cumulativeData: data.cumulative_data || null
      //     }
      //   })
      // } else {
      //   analyticsDispatch({
      //     type: 'SET_IMPACT_ON_USER_ENGAGEMENT_DATA',
      //     payload: {
      //       graph: [],
      //       cumulativeData: null
      //     }
      //   })
      // }
    } catch (error) {
      console.error('Error fetching impact on engagement:', error)
      analyticsDispatch({
        type: 'SET_IMPACT_ON_USER_ENGAGEMENT_DATA',
        payload: {
          graph: [],
          cumulativeData: null
        }
      })
      setIsFetching(false)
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
  }, [analytics.impact_on_user_engagement.filters,analytics.speed_performance.filters, selectedLandingPageId])

  return {
    isFetching,
    handleSelectedlandingPageIdChange,
    fetchMoreLandings,
    totalLandings: landingPages.totalLandings,
    isFetchingLandingPages: isloadMore
  }
}

export default useFetchImpactOnEngagement
