'use client'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { ExtendedLandingPage, funnelObj } from '@/context/analytics-context/types'
import { getRegionalMapData } from '@/lib/client-services'
import {
  getRegionalMapCountriesIframe
} from '@/lib/services'
import { createClient } from '@/utils/supabase/client'
import { useCallback, useEffect, useState } from 'react'
import { getLandingPageFromLocalStorage, upsertObjectImmutable } from '@/utils/utils';
import { getUserData } from '@/app/(main)/agency/(auth)/helper'
import { fetchAnalytics } from '@/lib/client-services'
import { getAllLandingPages } from '@/lib/landing-service'

const useFetchRegionalMaps = () => {
  const parsedLandingPageObject = getLandingPageFromLocalStorage();
  const [isFetching, setIsFetching] = useState<boolean>(true)
  const [isFetchingIframes, setIsFetchingIframes] = useState<boolean>(true)
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { selectedLandingPageId, landingPages, analytics } = analyticsState
  const supabase = createClient()
  const [hasMore, setHasMore] = useState(true)
  const [isloadMore, setIsloadMore] = useState(false)

  const selectedLandingPage = landingPages.pages.find(
    landingpage => landingpage.landingPageId === selectedLandingPageId
  )
  if (selectedLandingPage){
    localStorage.setItem('landingPage', JSON.stringify(selectedLandingPage));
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
      
      }else {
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
                ...parsedLandingPageObject?.Page?.[0] as funnelObj,
                aiEnhanced: landings[0]?.Page[0]?.aiEnhanced || false
              }
            }
          })
        }else {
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

  const fetchAllAnalytics = useCallback(async () => {
    setIsFetchingIframes(true)
    analyticsDispatch({type: 'RESET_IFRAMES_HEATMAP', payload: {heat_map : ""}})
    if (selectedLandingPage) {
      const { heatmapViewUrl, iframe_url } = await fetchAnalytics(
        selectedLandingPage.siteId,
        analytics.dropOffPercentage.filters?.funnel_id?.siteHsrId || -1
      )

      analyticsDispatch({
        type: 'SET_IFRAMES',
        payload: {
          heat_map: heatmapViewUrl,
          countries_regional_map: iframe_url
        }
      })
    }

    setIsFetchingIframes(false)
    analyticsDispatch({
      type: 'RESET_ALL_FETCHING_STATES'
    })
  }, [selectedLandingPageId])

  async function fetchRegionalMap() {
    const data = await getRegionalMapData({
      site_id: selectedLandingPage?.siteId || -1,
      ...analytics.reginalMap.filters
    })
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
    analyticsDispatch({
      type: 'RESET_ALL_FETCHING_STATES'
    })
  }

  const fetchRegioanlMapTop5CountriesAnalytics = async () => {
    const { device_type, period, traffic_source, user_segment } =
      analytics.reginalMap.filters

    // const response = await getRegionalMapTopFiveCountries({
    //   site_id: selectedLandingPage?.siteId || -1,
    //   device_type,
    //   period,
    //   traffic_source,
    //   user_segment
    // })
    // if (response?.length >= 0) {
    //   analyticsDispatch({
    //     type: 'SET_TOP_5_COUNTRIES_REGIONAL_MAPS_DATA',
    //     payload: response
    //   })
    // }
    // analyticsDispatch({
    //   type: 'RESET_ALL_FETCHING_STATES'
    // })
  }

  const fetchRegionalIframesForFilters = async () => {
    const { period } = analytics.reginalMap.filters

    try {
      setIsFetching(true)

      const response = await getRegionalMapCountriesIframe(
        selectedLandingPage?.siteId || -1,
        period
      )

      if (response && response.iframe_url) {
        analyticsDispatch({
          type: 'SET_REGIONAL_MAP_IFRAMES',
          payload: {
            iframe_url: response.iframe_url
          }
        })
      }
    } catch (error) {
      console.error('Error fetching regional iframes:', error)
      analyticsDispatch({
        type: 'SET_REGIONAL_MAP_IFRAMES',
        payload: {
          iframe_url: ''
        }
      })
    } finally {
      setIsFetching(false)
      analyticsDispatch({
        type: 'RESET_ALL_FETCHING_STATES'
      })
    }
  }

  useEffect(() => {
    if (!landingPages.isFetched) {
      fetchLandings()
    }
  }, [fetchLandings])

  useEffect(() => {
    // console.log('useEffect triggered')
    // console.log('selectedLandingPageId:', selectedLandingPageId)
    // console.log('filters:', analytics.reginalMap.filters)
    if (selectedLandingPageId) {
      // console.log('Calling fetch functions')
      fetchRegionalMap()
      fetchRegioanlMapTop5CountriesAnalytics()
      fetchRegionalIframesForFilters()
    }
  }, [selectedLandingPageId, analytics.reginalMap.filters])

  useEffect(() => {
    if (
      selectedLandingPageId &&
      analytics.dropOffPercentage.filters?.funnel_id?.pageId
    ) {
      fetchAllAnalytics()
    }
  }, [analytics.dropOffPercentage.filters])

  return {
    isFetching,
    isFetchingIframes,
    handleSelectedlandingPageIdChange,
    fetchMoreLandings,
    totalLandings: landingPages.totalLandings,
    isFetchingLandingPages: isloadMore
  }
}

export default useFetchRegionalMaps
