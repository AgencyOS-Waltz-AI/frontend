'use client'

import { getUserData } from '@/app/(main)/agency/(auth)/helper'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { getAllLandingPages } from '@/lib/landing-service'
import { createClient } from '@/utils/supabase/client'
import { useCallback, useEffect, useState } from 'react'

const useFetchlandings = () => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { landingPages, analytics } = analyticsState
  const supabase = createClient()
  const [hasMore, setHasMore] = useState(true)
  const [isloadMore, setIsloadMore] = useState(false)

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
      }
    } catch (error) {
      console.error('Error fetching more landings:', error)
    } finally {
      setIsloadMore(false)
      analyticsDispatch({
        type: 'RESET_ALL_FETCHING_STATES'
      })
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
    analyticsDispatch({
      type: 'RESET_ALL_FETCHING_STATES'
    })
  }, [supabase.auth])

  useEffect(() => {
    if (
      landingPages.pages.length <= 0 &&
      fetchLandings &&
      !landingPages.isFetched
    )
      fetchLandings()
  }, [fetchLandings])

  return {
    handleSelectedlandingPageIdChange,
    fetchMoreLandings,
    totalLandings: landingPages.totalLandings,
    isFetchingLandingPages: isloadMore
  }
}

export default useFetchlandings
