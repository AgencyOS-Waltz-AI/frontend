import { MainLoader } from '@/components/ui/loading_'
import { NotFound } from '@/components/ui/not-found'
import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import React, { useEffect, useState } from 'react'

const HeatmapGraph = ({
  identifier,
  iframes
}: {
  identifier: string
  iframes: { [key: string]: string }
}) => {
  const { analyticsState } = useAnalytics()
  const { isFetching, userBehaviourHeatmapData } =
    analyticsState.analytics.userBehaviourAnalysisHeatmap

  const [iframeLoading, setIframeLoading] = useState(true)

  useEffect(() => {
    setIframeLoading(true) // Reset iframe loading state when identifier changes
  }, [identifier])

  return (
    <div className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
      {/* Header Section */}
      <div className='border-slate-250 -mx-4 mb-4 flex items-center gap-2 border-b px-4 pb-4'>
        <div className='flex w-full items-center justify-between'>
          <div className='flex items-center'>
            <h3 className='font-semibold capitalize text-slate-700'>
              Click Distribution
            </h3>
          </div>
        </div>
      </div>

      {/* Heatmap Section */}
      <div className='h-full w-full pt-4'>
        {isFetching ? (
            <div className='flex h-full w-full items-center justify-center'>
              <MainLoader />
            </div>
        ) : !userBehaviourHeatmapData?.elements?.length ? (
            <div className='flex sm:h-full w-full items-center justify-center'>
              <NotFound />
          </div>
        ) : (
          <div className='aspect-video w-full relative'>
             {iframeLoading && (
              <div className='absolute inset-0 flex items-center justify-center bg-white'>
                <MainLoader />
              </div>
            )}
            <iframe
              src={iframes[identifier]}
              title='Heatmap'
              className='h-full w-full border-none'
              onLoad={() => setIframeLoading(false)}
            ></iframe>
            {/* Top 5 Most-Clicked Elements Section */}
            {!isFetching &&
              userBehaviourHeatmapData &&
              userBehaviourHeatmapData?.elements?.length > 0 && (
                <div>
                  <h4 className='mb-2 font-semibold text-slate-700'>
                    Top 5 Most-Clicked Elements
                  </h4>
                  <ul className='text-sm text-slate-600'>
                    {userBehaviourHeatmapData?.elements?.map(
                      (element, index) => (
                        <li
                          key={index}
                          className='flex items-center justify-between border-b py-2'
                        >
                          <span className='flex items-center'>
                            <span className='mr-2 inline-block h-3 w-3 rounded-full bg-blue-500'></span>
                            {element.name}
                          </span>
                          <span className='flex h-full items-center justify-center rounded-full border border-blue-500 px-3 py-1 text-xs font-medium text-blue-500'>
                            {element.percentage}
                          </span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              )}
          </div>
        )}
      </div>
    </div>
  )
}

export default HeatmapGraph
