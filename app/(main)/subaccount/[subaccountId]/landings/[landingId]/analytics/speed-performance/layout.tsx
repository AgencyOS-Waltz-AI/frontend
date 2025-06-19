'use client'
import AnalyticsHeaderInternal from '@/components/analytics/AnalyticsHeaderInternal'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import React, { useEffect, useMemo, useState } from 'react'
// import AiPrediction from '@/components/analytics/AI-prediction/AiPrediction'
import { MainLoader } from '@/components/ui/loading_'
import { EmptyLandingPage } from '@/components/ui/EmptyLandingPage'
import { useCreateLandingPage } from '@/hooks/business-logic-hooks/useCreateLandingPage'
import SpeedPerformanceBarGraph from '@/components/analytics/graphs/SpeedPerformanceBarGraph'
import TimeToFirstByteGraph from '@/components/analytics/graphs/TimeToFirstByteGraph'
import ImpactOnEngagementGraph from '@/components/analytics/graphs/ImpactOnEngagementGraph'
import { CommonFilters, ContinentsData, ContinentUserImpatchOnEngagementData, Graph, ImpactOnUserEngagementCumulativeData } from '@/context/analytics-context/types'
import { getPageImpactOnUserEngagement, getPageSpeedPerformance,getAllCountries, getAllStates, getAllCities,} from '@/lib/client-services'
import {  LocationData } from '@/lib/services'
import AnalyticsHeader from '@/components/analytics/AnalyticsHeader'
import { AnalyticsPageWrapper } from '@/components/analytics/AnalyticsPageWrapper'



  const SpeedPerformanceLayout = () => {

  const { analyticsState, analyticsDispatch } = useAnalytics()
  const { speed_performance } = analyticsState.analytics
  const { landingPages, commonFilters, analytics } = analyticsState
  const { selectedLandingPageId, period } = commonFilters as CommonFilters
  const selectedLandingPage = landingPages.pages.find(lp => lp.landingPageId === selectedLandingPageId)
  const [isFetching, setIsFetching] = useState<boolean>(true)
  const { isCreateLandingModalOpen, handleOpenModal, handleCreateLandingPage } =
    useCreateLandingPage()

  const [countries, setCountries] = useState<LocationData[]>([])
  const [states, setStates] = useState<LocationData[]>([])
  const [cities, setCities] = useState<LocationData[]>([])
  const [loading, setLoading] = useState(true)
  const [isFetchingSpeedPerformance, setSpeedPerformanceIFetching] = useState<boolean>(true)
  const [updatingComponent, setUpdatingComponent] = useState<string | null>(null)
    
  const handleDeviceTypeChange = (componentType: string) => {
    setUpdatingComponent(componentType)
  }

  useEffect(() => {
    const fetchAllLocationData = async () => {
      setLoading(true)
      const [countryRes, stateRes, cityRes] = await Promise.all([
        getAllCountries(),
        getAllStates(),
        getAllCities()
      ])
      setCountries(countryRes || [])
      setStates(stateRes || [])
      setCities(cityRes || [])
      setLoading(false)
    }
    fetchAllLocationData()
  }, [])

  const memoizedLocationData = useMemo(() => ({ loading, countries, states, cities }), [loading, countries, states, cities])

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
  }


    const processSpeedPerformanceData = (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      response: any,
      locationType: 'country' | 'state' | 'city' | 'continent' | ''
    ) => {
      
      const locationKey =
      locationType === 'country' || locationType === 'continent'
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
      if (!selectedLandingPage) return
    try {
      setSpeedPerformanceIFetching(true)
      const response = await getPageSpeedPerformance({
        site_id: selectedLandingPage?.siteId,
        period: period,
        ...(analyticsState.analytics.speed_performance.filters.device_type && {
          device_type: analyticsState.analytics.speed_performance.filters.device_type
        }),
        ...(analyticsState.analytics.speed_performance.filters.traffic_source && {
          traffic_source: analyticsState.analytics.speed_performance.filters.traffic_source
        }),
        ...(analyticsState.analytics.speed_performance.filters.location_type && {
          location_type: analyticsState.analytics.speed_performance.filters.location_type === 'continent'
            ? 'country'
            : analyticsState.analytics.speed_performance.filters.location_type
        }),
        ...(analyticsState.analytics.speed_performance.filters.locations?.length > 0 && {
          locations: analyticsState.analytics.speed_performance.filters.locations
        })
      })

      let processedData
      if (response === null) {
        setSpeedPerformanceIFetching(false)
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
        setSpeedPerformanceIFetching(false)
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
      setSpeedPerformanceIFetching(false)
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
      setSpeedPerformanceIFetching(false)
      analyticsDispatch({
        type: 'RESET_ALL_FETCHING_STATES'
      })
    }
    }

    const processedfetchImpactOnEngagementData = (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      response: any,
      locationType: 'country' | 'state' | 'city' | 'continent' | ''
    ) => {
      const locationKey =
         locationType === 'country' || locationType === 'continent'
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
      if(!period) return
      setIsFetching(true)
      try {
        const response = await getPageImpactOnUserEngagement({
          site_id: selectedLandingPage?.siteId || -1,
          ...analytics.impact_on_user_engagement.filters,
          period: period,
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

    const handleAnalyticsProcess = () => {
      if (updatingComponent === null) {
      fetchSpeedPerformanceAnalytics()
      fetchImpactOnEngagement()
    }
    if(updatingComponent == 'impact_on_user_engagement'){
      fetchImpactOnEngagement()
    }
    if(updatingComponent == 'speed_performance'){
      fetchSpeedPerformanceAnalytics()
    }
    }

  useEffect(() => {
    if (selectedLandingPageId) {
      handleAnalyticsProcess()
      setUpdatingComponent(null)
    }
  }, [analytics.speed_performance.filters, analytics.impact_on_user_engagement.filters])

  useEffect(() => {
    const ignore = false
    if (selectedLandingPageId) {
      setUpdatingComponent(null)
      handleAnalyticsProcess()
    }
    return () => {
      if (!ignore) {
        analyticsDispatch({
          type: 'SET_SPEED_PERFORMACE_DATA',
          payload: { cumulativeData: null, datewiseData: [], continents: [] }
        })
      }
    }
  }, [analytics.speed_performance.filters])
  

  if (landingPages.isFetched && landingPages.pages.length <= 0) {
    return (
      <AnalyticsPageWrapper pageName="Speed Performance Analytics">
        <div>
            <AnalyticsHeader
            heading='Speed Performance'
            onFiltersChange={handleAnalyticsProcess}

          />
          <EmptyLandingPage
            isCreateLandingModalOpen={isCreateLandingModalOpen}
            handleOpenModal={handleOpenModal}
            handleCreateLandingPage={handleCreateLandingPage}
          />
        </div>
      </AnalyticsPageWrapper>
    )
  }


  return (
    <AnalyticsPageWrapper pageName="Speed Performance Analytics">
      <div className='flex-1'>
            <AnalyticsHeaderInternal
            analyticsType='speed_performance'
            heading='Speed Performance'          
            showFilterButton
            isDropOffAnalysisFilter
            isFetching={landingPages.isFetching}
            onFiltersChange={handleAnalyticsProcess}
            locationData={memoizedLocationData}
          />

        {landingPages.isFetching ? (
          <div className='my-8 w-full text-center'>
            <MainLoader />
          </div>
        ) : (
          <div className='flex w-full flex-col gap-4'>
            {/* {children} */}
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4'>
          <SpeedPerformanceBarGraph
            title='Page Load time'
            avg_page_load={true}
            avg_server_respnse={false}
            showImage={false}
            showInfo={false}
            showExploreButton={false}
            className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'
            headerClassName='border-b border-slate-200 flex items-center gap-2 pb-4'
            isFetchingSpeedPerformance={isFetchingSpeedPerformance}
            onDeviceTypeChange={handleDeviceTypeChange}

          />
          <SpeedPerformanceBarGraph
            title='Server Response time'
            avg_page_load={false}
            avg_server_respnse={true}
            showImage={false}
            showInfo={false}
            showExploreButton={false}
            className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'
            headerClassName='border-b border-slate-200 flex items-center gap-2 pb-4'
            isFetchingSpeedPerformance={isFetchingSpeedPerformance}
            onDeviceTypeChange={handleDeviceTypeChange}

          />
        </div>
        <TimeToFirstByteGraph
          datewiseData={speed_performance.datewiseData}
          isFetchingSpeedPerformance={isFetchingSpeedPerformance}
          onDeviceTypeChange={handleDeviceTypeChange}
        />
        <ImpactOnEngagementGraph
          isFetching= {isFetching}
          onDeviceTypeChange={handleDeviceTypeChange}
        />  
        {/* <AiPrediction /> */}
          </div>
        )}
      </div>
    </AnalyticsPageWrapper>
  )
}

export default SpeedPerformanceLayout
