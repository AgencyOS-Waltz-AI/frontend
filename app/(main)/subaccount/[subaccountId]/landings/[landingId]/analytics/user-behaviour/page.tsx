'use client'
import AiPrediction from '@/components/analytics/AI-prediction/AiPrediction'
import AnalyticsHeader from '@/components/analytics/AnalyticsHeader'
import AnalyticsHeaderInternal from '@/components/analytics/AnalyticsHeaderInternal'
import HeatmapGraph from '@/components/analytics/user-behaviour/HeatmapGraph'
import HoverEngagementGraph from '@/components/analytics/user-behaviour/HoverEngagementGraph'
import ScrollDepthGraph from '@/components/analytics/user-behaviour/ScrollDepthGraph'
import TimeOnPageGraph from '@/components/analytics/user-behaviour/TimeOnPageGraph'
import { EmptyLandingPage } from '@/components/ui/EmptyLandingPage'
import { MainLoader } from '@/components/ui/loading_'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { formatDateWiseData } from '@/context/analytics-context/types'
import { useCreateLandingPage } from '@/hooks/business-logic-hooks/useCreateLandingPage'
import useFetchUserBehaviourAnalytics from '@/hooks/business-logic-hooks/useFetchUserBehaviourAnalytics'
import { ApexOptions } from 'apexcharts'
import React from 'react'

const AnalyticsUserBehaviourDetailPage = () => {
  const { analyticsState } = useAnalytics()
  const { isCreateLandingModalOpen, handleOpenModal, handleCreateLandingPage } = useCreateLandingPage()
  const { landingPages, selectedLandingPageId, analytics } = analyticsState
  const {
    userBehaviourAnalysisScrollDepth,
    userBehaviourAnalysisHoverEngagement
  } = analytics
  const { userBehaviourScrollDepthData } = userBehaviourAnalysisScrollDepth
  const { userBehaviourAnalysisTimeOnPage } = analyticsState.analytics

  const {
    handleSelectedlandingPageIdChange,
    fetchMoreLandings,
    totalLandings,
    isFetchingLandingPages,
  } = useFetchUserBehaviourAnalytics()
  const scrollDepthChartData = {
    series: [
      {
        name: 'Mobile',
        data:
          userBehaviourScrollDepthData?.daily_data?.mobile?.data.map(
            item => item.scroll_depth
          ) || []
      },
      {
        name: 'Tablet',
        data:
          userBehaviourScrollDepthData?.daily_data?.tablet?.data.map(
            item => item.scroll_depth
          ) || []
      },
      {
        name: 'Desktop',
        data:
          userBehaviourScrollDepthData?.daily_data?.desktop?.data.map(
            item => item.scroll_depth
          ) || []
      }
    ],
    options: {
      chart: {
        type: 'bar',
        toolbar: { show: false }
      },
      colors: ['#EAF0FF', '#C5D5FF', '#2E6CFF'],
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: '50%'
        }
      },
      dataLabels: { enabled: false },
      xaxis: {
        categories: formatDateWiseData(
          userBehaviourScrollDepthData?.daily_data?.desktop?.data,
          userBehaviourAnalysisScrollDepth?.filters?.period
        )
      },
      yaxis: {
        min: 0,
        max: 100
      },
      legend: { position: 'bottom', show: false }
    } as ApexOptions
  }
  const apexChartData = {
    series: [
      {
        name: 'Mobile',
        data: [1.2, 2.4, 1.6, 2.0, 1.5, 2.1, 1.7]
      },
      {
        name: 'Tablet',
        data: [0.8, 1.2, 1.0, 1.1, 0.9, 1.3, 1.1]
      },
      {
        name: 'Desktop',
        data: [1.0, 1.5, 1.2, 1.4, 1.3, 1.8, 1.4]
      }
    ],
    options: {
      chart: {
        type: 'bar',
        toolbar: {
          show: false
        }
      },
      colors: ['#EAF0FF', '#C5D5FF', '#2E6CFF'],
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: '50%'
        }
      },
      dataLabels: {
        enabled: false
      },
      xaxis: {
        categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
      },
      yaxis: {
        min: 0.5,
        max: 2.5,
        stepSize: 0.5,
        labels: {
          formatter: value => `${value.toFixed(1)}s`
        }
      },
      legend: {
        position: 'bottom',
        show: false
      }
    } as ApexOptions
  }

  if (landingPages.isFetched && landingPages.pages.length <= 0) {
    return (
      <div>
        <AnalyticsHeader
          heading='User Behaviour Analysis'
          fetchMoreLandings={fetchMoreLandings}
          isFetching={landingPages.isFetching}
          selectedLandingPageId={selectedLandingPageId}
          handleSelectedlandingPageIdChange={() => {}}
          landingPages={landingPages.pages}
          totalLandings={totalLandings}
          isFetchingLandingPages={isFetchingLandingPages}
        />
        <EmptyLandingPage
          isCreateLandingModalOpen={isCreateLandingModalOpen}
          handleOpenModal={handleOpenModal}
          handleCreateLandingPage={handleCreateLandingPage}
        />
      </div>
    )
  }

  return (
    <div className='flex-1'>
      <div>
        <AnalyticsHeaderInternal
          fetchMoreLandings={fetchMoreLandings}
          analyticsType='userBehaviourAnalysis'
          heading='User Behaviour Analysis'
          isFetching={landingPages.isFetching}
          selectedLandingPageId={selectedLandingPageId}
          handleSelectedlandingPageIdChange={handleSelectedlandingPageIdChange}
          landingPages={landingPages.pages}
          isUserBehaviourFilter={true}
          showFilterButton={true}
          showSubPageDropdown={true}
          totalLandings={totalLandings}
          isFetchingLandingPages={isFetchingLandingPages}
        />
      </div>

      {landingPages.isFetching ? (
        <div className='my-8 text-center'>
          <MainLoader/>
        </div>
      ) : (
        <div className='mt-4'>
          <div className='grid grid-cols-2 gap-4'>
            {/* Row 1: Heatmap */}
            <HeatmapGraph
              identifier='heat_map'
              iframes={analytics.iframe_urls}
            />

            <TimeOnPageGraph
              data={userBehaviourAnalysisTimeOnPage.userBehaviourTimeOnPageData}
              analyticsType='userBehaviourAnalysisTimeOnPage'
              title='Time on Page'
              distributionTitle='Time on Page Distribution'
            />
          </div>

          <div className='mt-4 grid grid-cols-1 gap-8'>
            <ScrollDepthGraph
              apexChartData={scrollDepthChartData}
              isFetching={userBehaviourAnalysisScrollDepth?.isFetching}
              cumulativeData={userBehaviourScrollDepthData?.cumulative_data}
            />
          </div>
          <div className='mt-4 grid grid-cols-1 gap-8'>
            <HoverEngagementGraph
              identifier='heat_map'
              iframes={analytics.iframe_urls}
              data={
                userBehaviourAnalysisHoverEngagement.userBehaviourHoverEngagementData
              }
              analyticsType='userBehaviourAnalysisHoverEngagement'
              title='Hover Engagement'
            />
          </div>
          <div className='mt-4'>
            <div className='mb-4'>
            <AiPrediction 
            isClickStream={true}
            predictionType='user-behavior'
            /> 
            </div>
            <ScrollDepthGraph
              IsAiPredictionPart={true}
              apexChartData={apexChartData}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default AnalyticsUserBehaviourDetailPage
