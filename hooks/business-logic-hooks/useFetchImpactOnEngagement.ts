import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { Graph } from '@/context/analytics-context/types'
import { ImpactOnUserEngagementCumulativeData } from '@/context/analytics-context/types'
// import { Graph } from '@/context/analytics-context/types'
import { getAllLandings } from '@/lib/queries'
import { getPageImpactOnUserEngagement } from '@/lib/services'
import { createClient } from '@/utils/supabase/client'
import { useCallback, useEffect } from 'react'

const useFetchImpactOnEngagement = () => {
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
  }

  const fetchLandings = useCallback(async () => {
    const { data: user } = await supabase.auth.getUser()
    const landings = await getAllLandings(user.user?.email || '')
    if (landings.length > 0)
      analyticsDispatch({
        type: 'SELECT_LANDING_PAGE',
        payload: { selectedLandingpageId: landings[0].landingPageId }
      })
    analyticsDispatch({ type: 'SAVE_LANDINGS', payload: { pages: landings } })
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
  async function fetchImpactOnEngagement() {
    try {
      const response = await getPageImpactOnUserEngagement({
        site_id: selectedLandingPage?.siteId || -1,
        ...analytics.impact_on_user_engagement.filters
      })

      if (response?.countries?.world_wide) {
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
        analyticsDispatch({
          type: 'SET_IMPACT_ON_USER_ENGAGEMENT_DATA',
          payload: {
            graph: [],
            cumulativeData: null
          }
        })
      }
    } catch (error) {
      console.error('Error fetching impact on engagement:', error)
      analyticsDispatch({
        type: 'SET_IMPACT_ON_USER_ENGAGEMENT_DATA',
        payload: {
          graph: [],
          cumulativeData: null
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
      fetchImpactOnEngagement()
    }
  }, [analytics.impact_on_user_engagement.filters, selectedLandingPageId])

  return { handleSelectedlandingPageIdChange }
}

export default useFetchImpactOnEngagement
