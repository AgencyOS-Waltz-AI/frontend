'use client'
import * as React from 'react'
import AnalyticsHeader from '@/components/analytics/AnalyticsHeader'
import AnalyticsMap from '@/components/analytics/AnalyticsMap'
import { analyticsMapsTypes } from '@/utils/constants'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import SpeedPerformanceBarGraph from '@/components/analytics/graphs/SpeedPerformanceBarGraph'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ScatterController,
  ArcElement
} from 'chart.js'
import UserBehaviourAnalysisGraph from '@/components/analytics/graphs/UserbehaviourGraph'
import useFetchAnalytics from '@/hooks/business-logic-hooks/useFetchAnalytics'
// import PredictiveModelingGraph from '@/components/analytics/graphs/PredictiveModelingGraph'
import AnalyticsHeaderInternal from '@/components/analytics/AnalyticsHeaderInternal'
import DropOffAnalysisPercentage from '@/components/analytics/drop-off/DropOffPercentage'
import ClickStreamDataDetailsGraph from '@/components/analytics/graphs/ClickStreamDataDetailsGraph'
import { MainLoader } from '@/components/ui/loading_'
import { EmptyLandingPage } from '@/components/ui/EmptyLandingPage'
import { useCreateLandingPage } from '@/hooks/business-logic-hooks/useCreateLandingPage'

ChartJS.register(
  ScatterController,
  CategoryScale,
  LinearScale,
  PointElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const Analytics = () => {
  const { analyticsState } = useAnalytics()
  const { analytics, landingPages, selectedLandingPageId } = analyticsState
  const { dropOffPercentage } = analytics
  const { clickStreamAnalyticData, isFetching } = analytics.clickStream
  const {
    isFetchingIframes,
    handleSelectedlandingPageIdChange,
    fetchMoreLandings,
    isFetchingLandingPages,
    totalLandings
  } = useFetchAnalytics()
  const { isCreateLandingModalOpen, handleOpenModal, handleCreateLandingPage } =
    useCreateLandingPage()

  if (landingPages.isFetched && landingPages.pages.length <= 0) {
    return (
      <div>
        <AnalyticsHeader
          heading='Analytics'
          fetchMoreLandings={fetchMoreLandings}
          isFetching={landingPages.isFetching}
          selectedLandingPageId={selectedLandingPageId}
          handleSelectedlandingPageIdChange={handleSelectedlandingPageIdChange}
          landingPages={landingPages.pages}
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
      <AnalyticsHeaderInternal
        analyticsType='dropDownAnalysis'
        heading='Analytics'
        isFetching={landingPages.isFetching}
        selectedLandingPageId={selectedLandingPageId}
        fetchMoreLandings={fetchMoreLandings}
        handleSelectedlandingPageIdChange={handleSelectedlandingPageIdChange}
        landingPages={landingPages.pages}
        showFilterButton={true}
        isDropOffAnalysisFilter={true}
        showSubPageDropdown={true}
        totalLandings={totalLandings}
        isFetchingLandingPages={isFetchingLandingPages}
      />

      {landingPages.isFetching ? (
        <div className='my-8 text-center'>
          {' '}
          <MainLoader />
        </div>
      ) : (
        <div className='mt-4 grid grid-cols-2 gap-4'>
          <DropOffAnalysisPercentage
            analyticsType='dropOffPercentage'
            data={dropOffPercentage.data}
            title='Drop Off Analysis'
            imageUrl='/images/DropOffAnalysis.svg'
            headerClassName='border-slate-250 flex items-center gap-2 border-b pb-4'
            showExploreButton={true}
            showInfo={true}
            showClass={true}
            isTruncateLabel={true}
            className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'
            isMainPage={true}
          />
          {analyticsMapsTypes?.map(e => {
            return (
              <AnalyticsMap
                isFetching={isFetchingIframes}
                identifier={e.identifier}
                iframes={analytics.iframe_urls}
                type={e.type}
                path={e.path}
                key={e.id}
                name={e.name}
              />
            )
          })}
          <SpeedPerformanceBarGraph
            title='Speed Performance'
            avg_page_load={true}
            avg_server_respnse={false}
          />
          <UserBehaviourAnalysisGraph />
          <ClickStreamDataDetailsGraph
            data={clickStreamAnalyticData}
            title='Clickstream Data'
            isFetching={isFetching}
            pageName='Analytics'
          />

          {/* <PredictiveModelingGraph title='Predictive Modeling' /> */}
        </div>
      )}
    </div>
  )
}

export default Analytics
