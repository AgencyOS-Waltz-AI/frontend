import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { fetchAnalytics, getAllLandings } from '@/lib/queries'
import {
  getClickStreamVisitDetails,
  getDropOffAnalysis,
  getDropOffPercentage,
  getPageSpeedPerformance,
  getPredictiveModeling,
  getRegionalMapData,
  getUserBehaviourAnalysis
} from '@/lib/services'
import { createClient } from '@/utils/supabase/client'
import { useCallback, useEffect, useState } from 'react'

const useFetchAnalytics = () => {
  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { selectedLandingPageId, landingPages, analytics } = analyticsState
  const supabase = createClient()
  const [isFetching, setIsFetching] = useState<boolean>(true)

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

  const fetchSpeedPerformanceAnalytics = async () => {
    try {
      const response = await getPageSpeedPerformance({
        site_id: selectedLandingPage?.siteId || -1,
        period: analyticsState.analytics.speed_performance.filters.period,
        device_type:
          analyticsState.analytics.speed_performance.filters.device_type,
        traffic_source:
          analyticsState.analytics.speed_performance.filters.traffic_source,
        location_type:
          analyticsState.analytics.speed_performance.filters.location_type,
        locations: analyticsState.analytics.speed_performance.filters.locations
      })

      // Check if response exists and has valid data
      if (
        !response?.countries?.world_wide ||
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
    } catch (error) {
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

  async function fetchClickStreamData() {
    const response = await getClickStreamVisitDetails({
      site_id: selectedLandingPage?.siteId || -1,
      ...analytics.clickStream.filters
    })

    if (response !== null) {
      analyticsDispatch({
        type: 'SET_CLICK_STREAM_DATA',
        payload: {
          clickStreamData: response['click-stream'].map(item => ({
            ...item,
            dimensions: item['click-dimension'],
            clickCount: item['click-count']
          }))
        }
      })
    } else {
      analyticsDispatch({
        type: 'SET_CLICK_STREAM_DATA',
        payload: {
          clickStreamData: []
        }
      })
    }
  }

  async function fetchUserBehaviourAnalysis() {
    const response3 = await getUserBehaviourAnalysis({
      site_id: selectedLandingPage?.siteId || -1,
      ...analytics.userBehaviourAnalysis.filters
    })
    if (response3 !== null && response3?.length > 0) {
      analyticsDispatch({
        type: 'SET_USER_BEHAVIOUR_ANALYSIS_DATA',
        payload: response3
      })
    } else {
      analyticsDispatch({
        type: 'SET_USER_BEHAVIOUR_ANALYSIS_DATA',
        payload: []
      })
    }
  }

  async function fetchDropOffAnalysis() {
    const response = await getDropOffAnalysis({
      site_id: 2,
      funnel_id: 183,
      period: 'last 7 days',
      device_type: 'desktop',
      traffic_source: '',
      user_segment: '',
      kpi: ''
    })
    if (response !== null) {
      analyticsDispatch({
        type: 'SET_DROP_OFF_ANALYSIS_DATA',
        payload: response
      })
    } else {
      analyticsDispatch({
        type: 'SET_DROP_OFF_ANALYSIS_DATA',
        payload: []
      })
    }
  }

  async function fetchPredictiveModeling() {
    // const data = await getPredictiveModeling()
    // console.log('predictive modeling', data)
    try {
      console.log('Fetching predictive modeling data...')
      const response = await getPredictiveModeling({
        site_id: selectedLandingPage?.siteId || -1,
        kpi: analytics.predictive_modeling.filters.kpi || 'nb_visits',
        forecast_days:
          analytics.predictive_modeling.filters.forecast_days || 30,
        date_range:
          analytics.predictive_modeling.filters.date_range || 'last30',
        region: analytics.predictive_modeling.filters.region || '',
        period: analytics.predictive_modeling.filters.period || 'last month',
        device_type:
          analytics.predictive_modeling.filters.device_type || 'desktop',
        traffic_source:
          analytics.predictive_modeling.filters.traffic_source || 'direct',
        location_type:
          analytics.predictive_modeling.filters.location_type || '',
        locations: analytics.predictive_modeling.filters.locations || []
      })

      console.log('Predictive modeling response:', response) // Debug log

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
    } catch (error) {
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

  async function fetchRegionalMap() {
    const data = await getRegionalMapData({
      site_id: selectedLandingPage?.siteId || -1,
      ...analytics.reginalMap.filters
    })
    console.log('regional map data', data)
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

  async function fetchDropOffPercentage() {
    const response = await getDropOffPercentage({
      site_id: selectedLandingPage?.siteId || -1,
      funnel_id: 346,
      period: analyticsState.analytics.dropOffPercentage.filters.period,
      device_type:
        analyticsState.analytics.dropOffPercentage.filters.device_type,
      traffic_source:
        analyticsState.analytics.dropOffPercentage.filters.traffic_source,
      user_segment:
        analyticsState.analytics.dropOffPercentage.filters.user_segment,
      kpi: analyticsState.analytics.dropOffPercentage.filters.kpi
    })
    if (response) {
      analyticsDispatch({
        type: 'SET_DROP_OFF_PERCENTAGE_DATA',
        payload: response
      })
    } else {
      analyticsDispatch({
        type: 'SET_DROP_OFF_PERCENTAGE_DATA',
        payload: null
      })
    }
  }

  const fetchAllAnalytics = useCallback(async () => {
    setIsFetching(true)
    if (selectedLandingPage) {
      const { heatmapViewUrl, iframe_url } = await fetchAnalytics(
        selectedLandingPage.siteId,
        selectedLandingPage.siteHsrId
      )

      analyticsDispatch({
        type: 'SET_IFRAMES',
        payload: {
          heat_map: heatmapViewUrl,
          countries_regional_map: iframe_url
        }
      })
    }

    setIsFetching(false)
  }, [selectedLandingPageId])

  useEffect(() => {
    if (
      landingPages.pages.length <= 0 &&
      fetchLandings &&
      !landingPages.isFetched
    )
      fetchLandings()
  }, [fetchLandings])

  useEffect(() => {
    if (selectedLandingPageId) {
      fetchAllAnalytics()
    }
  }, [fetchAllAnalytics])

  useEffect(() => {
    if (selectedLandingPageId) {
      fetchClickStreamData()
    }
  }, [analytics.clickStream.filters, selectedLandingPageId])

  useEffect(() => {
    if (selectedLandingPageId) {
      fetchSpeedPerformanceAnalytics()
    }
  }, [analytics.speed_performance.filters, selectedLandingPageId])

  useEffect(() => {
    if (selectedLandingPageId) {
      fetchUserBehaviourAnalysis()
    }
  }, [analytics.userBehaviourAnalysis.filters, selectedLandingPageId])

  useEffect(() => {
    if (selectedLandingPageId) {
      fetchDropOffAnalysis()
    }
  }, [analytics.dropDownAnalysis.filters, selectedLandingPageId])

  useEffect(() => {
    if (selectedLandingPageId) {
      fetchRegionalMap()
    }
  }, [selectedLandingPageId, analytics.reginalMap.filters])

  useEffect(() => {
    if (selectedLandingPageId) {
      fetchRegionalMap()
    }
  }, [selectedLandingPageId, analytics.reginalMap.filters])

  useEffect(() => {
    if (selectedLandingPageId) {
      fetchPredictiveModeling()
    }
  }, [selectedLandingPageId, analytics.predictive_modeling.filters])


  useEffect(() => {
    if (selectedLandingPageId) {
      fetchDropOffPercentage()
    }
  }, [analytics.dropOffPercentage.filters, selectedLandingPageId])

  return { isFetchingIframes: isFetching, handleSelectedlandingPageIdChange }
}

export default useFetchAnalytics
