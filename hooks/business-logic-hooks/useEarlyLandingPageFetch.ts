'use client'

// import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { getAllLandings } from '@/lib/queries'
import { createClient } from '@/utils/supabase/client'
import { useCallback, useEffect, useState, useRef } from 'react'
import { ExtendedLandingPage } from '@/components/analytics/AnalyticsFIlters'

const useEarlyLandingPagesFetch = () => {
  const supabase = createClient()
  const [isLoading, setIsLoading] = useState(false)
  const [localLandingPages, setLocalLandingPages] = useState<
    ExtendedLandingPage[]
  >([])
  const [localPageNumber, setLocalPageNumber] = useState(1)
  const [localTotalCount, setLocalTotalCount] = useState(0)
  const [hasMore, setHasMore] = useState(true)
  const hasInitialFetch = useRef(false)

  const fetchLandingPagesEarly = useCallback(
    async (pageNumber = 1) => {
      if (isLoading || (hasInitialFetch.current && pageNumber === 1)) return

      setIsLoading(true)
      try {
        const { data: user } = await supabase.auth.getUser()
        const { landings, totalCount } = await getAllLandings(
          user.user?.email || '',
          true,
          pageNumber,
          5
        )

        setLocalTotalCount(totalCount || 0)

        if (landings.length === 0) {
          setHasMore(false)
        } else {
          const mappedLandings = landings.map(landing => ({
            ...landing,
            Page: landing.Page?.map(page => ({
              ...page,
              funnelId: page.funnelId || 0,
              status: page.status || false,
              aiEnhanced: page.aiEnhanced || false
            }))
          }))

          if (pageNumber === 1) {
            setLocalLandingPages(mappedLandings)
            hasInitialFetch.current = true
          } else {
            setLocalLandingPages(prev => [...prev, ...mappedLandings])
          }

          setLocalPageNumber(pageNumber + 1)
        }
      } catch (error) {
        console.error('Error fetching landing pages early:', error)
      } finally {
        setIsLoading(false)
      }
    },
    [isLoading, supabase.auth]
  )

  const fetchMoreEarlyLandingPages = useCallback(async () => {
    if (!hasMore || isLoading) return
    await fetchLandingPagesEarly(localPageNumber)
  }, [fetchLandingPagesEarly, hasMore, isLoading, localPageNumber])

  useEffect(() => {
    if (!hasInitialFetch.current) {
      fetchLandingPagesEarly(1)
    }
  }, [fetchLandingPagesEarly])

  return {
    earlyLandingPages: localLandingPages,
    isEarlyLandingPagesLoading: isLoading,
    fetchMoreEarlyLandingPages,
    hasMoreEarlyLandingPages:
      hasMore && localLandingPages.length < localTotalCount,
    totalEarlyLandingPages: localTotalCount
  }
}

export default useEarlyLandingPagesFetch
