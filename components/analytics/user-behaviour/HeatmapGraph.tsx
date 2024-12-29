import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
import { Loader } from 'lucide-react'
import React from 'react'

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
      <div className='mb-4 aspect-video w-full'>
        {isFetching ? (
          <div className='flex h-full w-full items-center justify-center'>
            <Loader className='animate-spin' />
          </div>
        ) : !userBehaviourHeatmapData?.elements?.length ? (
          <div className='flex h-full w-full items-center justify-center'>
            <p className='text-center text-gray-500'>No data available</p>
          </div>
        ) : (
          <iframe
            src={iframes[identifier]}
            title='Heatmap'
            className='h-full w-full border-none'
          ></iframe>
        )}
      </div>

      {/* Top 5 Most-Clicked Elements Section */}
      {!isFetching &&
        userBehaviourHeatmapData &&
        userBehaviourHeatmapData?.elements?.length > 0 && (
          <div>
            <h4 className='mb-2 font-semibold text-slate-700'>
              Top 5 Most-Clicked Elements
            </h4>
            <ul className='text-sm text-slate-600'>
              {userBehaviourHeatmapData?.elements?.map((element, index) => (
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
              ))}
              {/* <li className='flex items-center justify-between border-b py-2'>
            <span className='flex items-center'>
              <span className='mr-2 inline-block h-3 w-3 rounded-full bg-purple-500'></span>
              Management
            </span>
            <span className='flex items-center justify-center rounded-full border border-purple-500 px-3 py-1 text-xs font-medium text-purple-500'>
              72%
            </span>
          </li>
          <li className='flex items-center justify-between border-b py-2'>
            <span className='flex items-center'>
              <span className='mr-2 inline-block h-3 w-3 rounded-full bg-green-500'></span>
              Development
            </span>
            <span className='flex items-center justify-center rounded-full border border-green-500 px-3 py-1 text-xs font-medium text-green-500'>
              50%
            </span>
          </li>
          <li className='flex items-center justify-between border-b py-2'>
            <span className='flex items-center'>
              <span className='mr-2 inline-block h-3 w-3 rounded-full bg-yellow-500'></span>
              Design
            </span>
            <span className='flex items-center justify-center rounded-full border border-yellow-500 px-3 py-1 text-xs font-medium text-yellow-500'>
              16%
            </span>
          </li>
          <li className='flex items-center justify-between py-2'>
            <span className='flex items-center'>
              <span className='mr-2 inline-block h-3 w-3 rounded-full bg-gray-500'></span>
              Other
            </span>
            <span className='flex items-center justify-center rounded-full border border-gray-500 px-3 py-1 text-xs font-medium text-gray-500'>
              5%
            </span>
          </li> */}
            </ul>
          </div>
        )}
    </div>
  )
}

export default HeatmapGraph
