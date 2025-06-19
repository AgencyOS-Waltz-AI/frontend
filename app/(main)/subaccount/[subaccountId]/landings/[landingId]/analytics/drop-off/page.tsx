'use client'
// import AiPrediction from '@/components/analytics/AI-prediction/AiPrediction'
import AnalyticsHeader from '@/components/analytics/AnalyticsHeader'
import AnalyticsHeaderInternal from '@/components/analytics/AnalyticsHeaderInternal'
import TimeOnPageGraph from '@/components/analytics/user-behaviour/TimeOnPageGraph'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import {
  ResponseDropOffByTrafficType,
  ResponseDropOffByVisitorType
} from '@/lib/services'

import React, { useCallback, useEffect, useState } from 'react'
// import DropOffRateChart from '@/components/analytics/drop-off/DropOffRateChart'
// import DropOffAnalysisPercentage from '@/components/analytics/drop-off/DropOffPercentage'
import { MainLoader } from '@/components/ui/loading_'
import { useCreateLandingPage } from '@/hooks/business-logic-hooks/useCreateLandingPage'
import { EmptyLandingPage } from '@/components/ui/EmptyLandingPage'
// import useFetchAnalytics from '@/hooks/business-logic-hooks/useFetchAnalytics'
// import TopClickedAreasGraph from '@/components/analytics/graphs/ClickStreamTopClickedAreasGraph'
import {
  getDropOffAnalysisByTrafficType,
  getDropOffAnalysisByVisitorType
} from '@/lib/client-services'
import { CommonFilters } from '@/context/analytics-context/types'
import { AnalyticsPageWrapper } from '@/components/analytics/AnalyticsPageWrapper'

const AnalyticsDropOffDetailPage = () => {
  const { analyticsState, analyticsDispatch } = useAnalytics()

  // const { landingPages, selectedLandingPageId, analytics } = analyticsState
  // const { landingPages, analytics, commonFilters, selectedLandingPageId } = analyticsState
  const { landingPages, commonFilters, analytics } = analyticsState
  const { selectedLandingPageId, period } = commonFilters as CommonFilters

  const {
    dropOffByTrafficType,
    dropOffByVisitorType
    // userBehaviourAnalysisHoverEngagement,
    // dropOffOverTime,
    // dropOffPercentage
  } = analytics
  // const { clickStreamAnalyticData, isFetching } = analytics.clickStream
  const { isCreateLandingModalOpen, handleOpenModal, handleCreateLandingPage } =
    useCreateLandingPage()
  const [updatingComponent, setUpdatingComponent] = useState<string | null>(
    null
  )

  const handleDeviceTypeChange = useCallback((componentType: string) => {
    setUpdatingComponent(componentType)
  }, [])

  const mapTrafficSourcesToResponse = useCallback(
    (data: ResponseDropOffByTrafficType) => {
      return data?.traffic_sources?.map(source => ({
        [source.traffic_type]: source.data.exit_rate
      }))
    },
    []
  )

  const mapVisitorTypesToResponse = useCallback(
    (data: ResponseDropOffByVisitorType) => {
      return data?.visitor_types?.map(visitor => ({
        [visitor.visitor_type]: visitor?.data?.exit_rate
      }))
    },
    []
  )

  const handleAnalyticsProcess = useCallback(async () => {
    const selected = landingPages.pages.find(
      lp => lp.landingPageId === selectedLandingPageId
    )
    if (!selected) return

    const trafficFilters = analytics.dropDownAnalysis?.filters || {}
    const { user_segment, traffic_source, kpi } = trafficFilters

    const commonPayload = {
      site_id: selected.siteId,
      period,
      ...(user_segment && { user_segment }),
      ...(traffic_source && { traffic_source }),
      ...(kpi && { kpi })
    }

    try {
      // For initial load or filter changes
      if (updatingComponent === null) {
        const [trafficData, visitorData] = await Promise.all([
          getDropOffAnalysisByTrafficType({
            ...commonPayload,
            device_type:
              analyticsState.analytics.dropOffByTrafficType.filters.device_type
          }),
          getDropOffAnalysisByVisitorType({
            ...commonPayload,
            device_type:
              analyticsState.analytics.dropOffByVisitorType.filters.device_type
          })
        ])

        analyticsDispatch({
          type: 'SET_DROP_OFF_ANALYSIS_BY_TRAFFIC_TYPE_DATA',
          payload: trafficData
        })
        analyticsDispatch({
          type: 'SET_DROP_OFF_ANALYSIS_BY_VISITOR_TYPE_DATA',
          payload: visitorData
        })
        return
      }

      // For device type changes
      if (updatingComponent === 'dropOffByTrafficType') {
        const trafficData = await getDropOffAnalysisByTrafficType({
          ...commonPayload,
          device_type:
            analyticsState.analytics.dropOffByTrafficType.filters.device_type
        })
        analyticsDispatch({
          type: 'SET_DROP_OFF_ANALYSIS_BY_TRAFFIC_TYPE_DATA',
          payload: trafficData
        })
      }

      if (updatingComponent === 'dropOffByVisitorType') {
        const visitorData = await getDropOffAnalysisByVisitorType({
          ...commonPayload,
          device_type:
            analyticsState.analytics.dropOffByVisitorType.filters.device_type
        })
        analyticsDispatch({
          type: 'SET_DROP_OFF_ANALYSIS_BY_VISITOR_TYPE_DATA',
          payload: visitorData
        })
      }
    } catch (error) {
      console.error('Error fetching analytics:', updatingComponent, error)
      if (updatingComponent === null) {
        analyticsDispatch({
          type: 'SET_DROP_OFF_ANALYSIS_BY_TRAFFIC_TYPE_DATA',
          payload: null
        })
        analyticsDispatch({
          type: 'SET_DROP_OFF_ANALYSIS_BY_VISITOR_TYPE_DATA',
          payload: null
        })
      } else if (updatingComponent === 'dropOffByTrafficType') {
        analyticsDispatch({
          type: 'SET_DROP_OFF_ANALYSIS_BY_TRAFFIC_TYPE_DATA',
          payload: null
        })
      } else if (updatingComponent === 'dropOffByVisitorType') {
        analyticsDispatch({
          type: 'SET_DROP_OFF_ANALYSIS_BY_VISITOR_TYPE_DATA',
          payload: null
        })
      }
    } finally {
      analyticsDispatch({ type: 'RESET_ALL_FETCHING_STATES' })
      setUpdatingComponent(null)
    }
  }, [
    selectedLandingPageId,
    period,
    analytics.dropDownAnalysis?.filters,
    analyticsState.analytics.dropOffByTrafficType.filters.device_type,
    analyticsState.analytics.dropOffByVisitorType.filters.device_type,
    updatingComponent
  ])

  useEffect(() => {
    if (!selectedLandingPageId) return
    if (selectedLandingPageId) {
      setUpdatingComponent(null)
      handleAnalyticsProcess()
    }
  }, [analytics.dropDownAnalysis?.filters, updatingComponent])
  useEffect(() => {
    if (!selectedLandingPageId) return

    return () => {
      analyticsDispatch({
        type: 'SET_DROP_OFF_ANALYSIS_BY_TRAFFIC_TYPE_DATA',
        payload: null
      })
      analyticsDispatch({
        type: 'SET_DROP_OFF_ANALYSIS_BY_VISITOR_TYPE_DATA',
        payload: null
      })
    }
  }, [])

  if (landingPages.isFetched && landingPages?.pages?.length <= 0) {
    return (
      <AnalyticsPageWrapper pageName='Drop Off Analysis'>
        <div>
          <AnalyticsHeader
            heading='Drop Off Analysis'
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
    <AnalyticsPageWrapper pageName='Drop Off Analysis'>
      <div className='flex-1'>
        <AnalyticsHeaderInternal
          analyticsType='dropDownAnalysis'
          heading='Drop Off Analysis'
          showFilterButton
          isDropOffAnalysisFilter
          isFetching={landingPages.isFetching}
          onFiltersChange={handleAnalyticsProcess}
        />

        {landingPages.isFetching ? (
          <div className='my-8 text-center'>
            <MainLoader />
          </div>
        ) : (
          <div className='mt-4 flex flex-col gap-4'>
            {/* <DropOffAnalysisPercentage
              analyticsType='dropOffPercentage'
              data={dropOffPercentage?.data}
              title='Drop Off Analysis'
              showImage={false}
              showInfo={false}
              showExploreButton={false}
              className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'
              headerClassName='border-b border-slate-200 flex items-center gap-2 pb-4'
              isMainPage={false}
            />
            <div>
              <DropOffRateChart
                data={
                  dropOffOverTime?.data ?? {
                    datewise_data: [],
                    drop_off_by_devices: []
                  }
                }
                analyticsType='dropOffOverTime'
                title='Drop Off Rate Over Time'
              />
            </div> */}
            <div className='grid grid-cols-2 gap-4'>
              <TimeOnPageGraph
                analyticsType='dropOffByTrafficType'
                data={
                  dropOffByTrafficType?.data
                    ? mapTrafficSourcesToResponse(dropOffByTrafficType?.data)
                    : []
                }
                title='Drop Off by Traffic Type'
                onDeviceTypeChange={handleDeviceTypeChange}
              />
              <TimeOnPageGraph
                analyticsType='dropOffByVisitorType'
                data={
                  dropOffByVisitorType?.data
                    ? mapVisitorTypesToResponse(dropOffByVisitorType?.data)
                    : []
                }
                totalExitCount={
                  dropOffByVisitorType?.data?.total_exit_count || 0
                }
                title='Drop Off by Device Type'
                onDeviceTypeChange={handleDeviceTypeChange}
              />
            </div>
            {/* <div className='mt-8 grid grid-cols-1 gap-8'>
              <HoverEngagementGraph
                identifier='heat_map'
                iframes={analytics?.iframe_urls}
                data={
                  userBehaviourAnalysisHoverEngagement?.userBehaviourHoverEngagementData
                }
                analyticsType='userBehaviourAnalysisHoverEngagement'
                title='Scroll Heatmap'
              />
            </div> */}
            <div>
              {/* <AiPrediction predictionType='drop-off' /> */}
            </div>
          </div>
        )}
      </div>
    </AnalyticsPageWrapper>
  )
}

export default AnalyticsDropOffDetailPage
