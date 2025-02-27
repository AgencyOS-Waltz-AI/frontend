import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { getAllLandings } from '@/lib/queries'
import { getClickStreamVisitDetails } from '@/lib/services'
import { createClient } from '@/utils/supabase/client'
import { useCallback, useEffect } from 'react'

const useFetchClickStreamAnalytics = () => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { selectedLandingPageId, landingPages, analytics } = analyticsState
  const supabase = createClient()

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

  const fetchLandings = useCallback(async () => {
    const { data: user } = await supabase.auth.getUser()
    const landings = await getAllLandings(user.user?.email || '')
    if (landings.length > 0) {
      analyticsDispatch({
        type: 'SELECT_LANDING_PAGE',
        payload: { selectedLandingpageId: landings?.[0].landingPageId }
      })
      analyticsDispatch({ type: 'SAVE_LANDINGS', payload: { pages: landings } })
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
  }, [supabase.auth])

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
  }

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

  return { handleSelectedlandingPageIdChange }
}

export default useFetchClickStreamAnalytics
