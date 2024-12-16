'use client'
import AnalyticsHeader from '@/components/analytics/AnalyticsHeader'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import useFetchUserBehaviourAnalytics from '@/hooks/business-logic-hooks/useFetchUserBehaviourAnalytics'
import { Loader } from 'lucide-react'
import React from 'react'

const AnalyticsUserBehaviourDetailPage = () => {
  const { analyticsState } = useAnalytics()

  const { landingPages, selectedLandingPageId } = analyticsState

  const { handleSelectedlandingPageIdChange } = useFetchUserBehaviourAnalytics()

  if (landingPages.isFetched && landingPages.pages.length <= 0) {
    return (
      <div>
        <AnalyticsHeader
          heading='User Behaviour'
          isFetching={landingPages.isFetching}
          selectedLandingPageId={selectedLandingPageId}
          handleSelectedlandingPageIdChange={() => {}}
          landingPages={landingPages.pages}
        />
        <h1 className='my-3 text-center text-lg font-bold'>
          No Landing pages Avalaible for tracking Analytics
        </h1>
      </div>
    )
  }

  return (
    <div className='flex-1'>
      <AnalyticsHeader
        heading='User Behaviour'
        isFetching={landingPages.isFetching}
        selectedLandingPageId={selectedLandingPageId}
        handleSelectedlandingPageIdChange={handleSelectedlandingPageIdChange}
        landingPages={landingPages.pages}
      />

      {landingPages.isFetching ? (
        <div className='my-8 text-center'>
          {' '}
          <Loader className='mx-auto animate-spin' />
        </div>
      ) : (
        <div className='grid grid-cols-2 gap-4 p-4'></div>
      )}
    </div>
  )
}

export default AnalyticsUserBehaviourDetailPage
