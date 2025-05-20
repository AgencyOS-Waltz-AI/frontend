'use client'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { ContinentsData, funnelObj } from '@/context/analytics-context/types'
import { ExtendedLandingPage } from '@/context/analytics-context/types'
import {
  getLandingPageFromLocalStorage,
  upsertObjectImmutable
} from '@/utils/utils'
import { getPageSpeedPerformance } from '@/lib/client-services'
import { getPageUserEngagementImpact } from '@/lib/services'
import { createClient } from '@/utils/supabase/client'
import { useCallback, useEffect, useState } from 'react'
import { getAllLandingPages } from '@/lib/landing-service'
import { getUserData } from '@/app/(main)/agency/(auth)/helper'

const useFetchSpeedPerformance = () => {
  const parsedLandingPageObject = getLandingPageFromLocalStorage()
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { selectedLandingPageId, landingPages, analytics } = analyticsState
  const [isFetching, setIsFetching] = useState<boolean>(true)
  const supabase = createClient()
  const [hasMore, setHasMore] = useState(true)
  const [isloadMore, setIsloadMore] = useState(false)

  const selectedLandingPage = landingPages.pages.find(
    landingpage => landingpage.landingPageId === selectedLandingPageId
  )
  if (selectedLandingPage) {
    localStorage.setItem('landingPage', JSON.stringify(selectedLandingPage))
  }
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
        if (parsedLandingPageObject) {
          const totalLandingAfter = upsertObjectImmutable(
            landingPages.pages,
            parsedLandingPageObject,
            'siteId'
          )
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
        } else {
          analyticsDispatch({
            type: 'APPEND_LANDINGS',
            payload: {
              pages: landingPages.pages,
              pageNumber: landingPages.pageNumber,
              totalLandings: 0
            }
          })
        }
        // analyticsDispatch({
        //   type: 'APPEND_LANDINGS',
        //   payload: {
        //     pages: landingPages.pages,
        //     pageNumber: landingPages.pageNumber,
        //     totalLandings: 0
        //   }
        // })
      } else {
        if (parsedLandingPageObject) {
          const concateLanding = [...landingPages.pages, ...landings]
          const totalLandingAfter = upsertObjectImmutable(
            concateLanding as ExtendedLandingPage[],
            parsedLandingPageObject as ExtendedLandingPage,
            'siteId'
          )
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
        } else {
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
      console.error('Error fetching more landings data:', error)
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
      if (parsedLandingPageObject) {
        const totalLandingAfter = upsertObjectImmutable(
          landings as ExtendedLandingPage[],
          parsedLandingPageObject,
          'siteId'
        )
        analyticsDispatch({
          type: 'SELECT_LANDING_PAGE',
          payload: {
            selectedLandingpageId: parsedLandingPageObject.landingPageId
          }
        })
        analyticsDispatch({
          type: 'SAVE_LANDINGS',
          payload: {
            pages: totalLandingAfter.map(page => ({
              ...page,
              subAccountId: page.subAccountId || ''
            })),
            pageNumber: 2,
            totalLandings: totalCount
          }
        })
      } else {
        analyticsDispatch({
          type: 'SELECT_LANDING_PAGE',
          payload: { selectedLandingpageId: landings[0].landingPageId }
        })
        analyticsDispatch({
          type: 'SAVE_LANDINGS',
          payload: { pages: landings, pageNumber: 2, totalLandings: totalCount }
        })
      }

      if (
        !analytics.dropOffPercentage.filters?.funnel_id?.pageId &&
        Array.isArray(landings[0]?.Page) &&
        landings[0]?.Page?.length > 0
      ) {
        if (parsedLandingPageObject) {
          analyticsDispatch({
            type: 'UPDATE_FUNNEL_ID_FILTER',
            payload: {
              funnel_id: {
                ...(parsedLandingPageObject?.Page?.[0] as funnelObj),
                aiEnhanced: landings[0]?.Page[0]?.aiEnhanced || false
              }
            }
          })
        } else {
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
      }
    } else {
      analyticsDispatch({
        type: 'SAVE_LANDINGS',
        payload: { pages: [], pageNumber: 1, totalLandings: totalCount }
      })
    }
  }, [supabase.auth])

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

  const processSpeedPerformanceData = (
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
          'cumulative-data': null,
          'datewise-data': []
        }
      }

      const pages = response[locationKey][location]

      for (const page in pages) {
        const pageData = pages[page]

        // Merge cumulative data (Taking the latest available one)
        if (pageData['cumulative-data']) {
          locationData[locationName]['cumulative-data'] =
            pageData['cumulative-data']
        }

        // Merge datewise data (Appending all location-specific data under the locationName)
        if (pageData['datewise-data']) {
          locationData[locationName]['datewise-data'].push(
            ...pageData['datewise-data']
          )
        }
      }
    }

    // Convert object to array of objects
    return {
      continents: Object.keys(locationData).map(continent => ({
        [continent]: locationData[continent]
      }))
    }
  }

  const fetchSpeedPerformanceAnalytics = async () => {
    try {
      setIsFetching(true)
      const response = await getPageSpeedPerformance({
        site_id: selectedLandingPage?.siteId || -1,
        period: analyticsState.analytics.speed_performance.filters.period,
        device_type:
          analyticsState.analytics.speed_performance.filters.device_type,
        traffic_source:
          analyticsState.analytics.speed_performance.filters.traffic_source,
        location_type:
          analyticsState.analytics.speed_performance.filters.location_type ===
          'continent'
            ? 'country'
            : analyticsState.analytics.speed_performance.filters.location_type,
        locations: analyticsState.analytics.speed_performance.filters.locations
      })

      let processedData
      if (response === null) {
        setIsFetching(false)
        analyticsDispatch({
          type: 'SET_SPEED_PERFORMACE_DATA',
          payload: {
            cumulativeData: null,
            datewiseData: [],
            continents: []
          }
        })
        analyticsDispatch({
          type: 'RESET_ALL_FETCHING_STATES'
        })
        setIsFetching(false)
        return
      }
      if (
        response?.countries?.world_wide &&
        Object.keys(response.countries.world_wide).length > 0
      ) {
        const pageKey = Object.keys(response.countries.world_wide)[0]
        const pageData = response.countries.world_wide[pageKey]
        processedData = {
          cumulativeData: pageData?.['cumulative-data'] || null,
          datewiseData: pageData?.['datewise-data'] || [],
          continents: []
        }
        analyticsDispatch({
          type: 'SET_SPEED_PERFORMACE_DATA',
          payload: processedData
        })
      } else {
        const processedData =
          (processSpeedPerformanceData(
            response,
            analyticsState?.analytics?.speed_performance?.filters
              ?.location_type as 'country' | 'state' | 'city' | 'continent' | ''
          ) as { continents: ContinentsData[] }) || []

        analyticsDispatch({
          type: 'SET_SPEED_PERFORMACE_DATA',
          payload: {
            cumulativeData: null,
            datewiseData: [],
            continents: processedData?.['continents'] || []
          }
        })
      }
      analyticsDispatch({
        type: 'RESET_ALL_FETCHING_STATES'
      })
      setIsFetching(false)
    } catch (error) {
      console.error('Error fetching speed performance data:', error)
      analyticsDispatch({
        type: 'SET_SPEED_PERFORMACE_DATA',
        payload: {
          cumulativeData: null,
          datewiseData: [],
          continents: []
        }
      })
      setIsFetching(false)
      analyticsDispatch({
        type: 'RESET_ALL_FETCHING_STATES'
      })
    }
  }

  async function fetchUserEngagementImapact() {
    const data = await getPageUserEngagementImpact({
      site_id: selectedLandingPage?.siteId || -1,
      ...analytics.speed_performance.filters
    })
    analyticsDispatch({
      type: 'SET_USER_ENGAGEMENT_IMPACT',
      payload: data
    })
    analyticsDispatch({
      type: 'RESET_ALL_FETCHING_STATES'
    })
  }

  useEffect(() => {
    if (!landingPages.isFetched) {
      fetchLandings()
    }
  }, [fetchLandings])

  useEffect(() => {
    if (selectedLandingPageId) {
      fetchSpeedPerformanceAnalytics()
      // fetchUserEngagementImapact()
    }
  }, [analytics.speed_performance.filters, selectedLandingPageId])

  return {
    isFetching,
    handleSelectedlandingPageIdChange,
    fetchMoreLandings,
    totalLandings: landingPages.totalLandings,
    isFetchingLandingPages: isloadMore
  }
}

export default useFetchSpeedPerformance
