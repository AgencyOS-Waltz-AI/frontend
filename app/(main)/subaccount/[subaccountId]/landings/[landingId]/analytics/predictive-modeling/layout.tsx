// 'use client'
// import AnalyticsHeaderInternal from '@/components/analytics/AnalyticsHeaderInternal'
// import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
// import useFetchPredictiveModeling from '@/hooks/business-logic-hooks/useFetchPredictiveModeling'
// import { Loader } from 'lucide-react'
// import React from 'react'
// import AiPrediction from '@/components/analytics/AI-prediction/AiPrediction'
// import { predictiveModelPredictionData } from '@/utils/constants'

// interface SpeedPerformanceLayoutProps {
//   children: React.ReactNode
// }

// const SpeedPerformanceLayout = ({ children }: SpeedPerformanceLayoutProps) => {
//   const { analyticsState } = useAnalytics()
//   const { landingPages, selectedLandingPageId } = analyticsState
//   const { handleSelectedlandingPageIdChange } = useFetchPredictiveModeling()

//   if (landingPages.isFetched && landingPages.pages.length <= 0) {
//     return (
//       <div>
//         <AnalyticsHeaderInternal
//           analyticsType='predictive_modeling'
//           heading='Predictive/Historical analysis'
//           isFetching={landingPages.isFetching}
//           selectedLandingPageId={selectedLandingPageId}
//           handleSelectedlandingPageIdChange={() => {}}
//           landingPages={landingPages.pages}
//         />
//         <h1 className='my-3 text-center text-lg font-bold'>
//           No Landing pages Available for tracking Analytics
//         </h1>
//       </div>
//     )
//   }

//   return (
//     <div className='flex-1 px-8 py-6'>
//       <AnalyticsHeaderInternal
//         analyticsType='predictive_modeling'
//         heading='Predictive/Historical analysis'
//         isFetching={landingPages.isFetching}
//         selectedLandingPageId={selectedLandingPageId}
//         handleSelectedlandingPageIdChange={handleSelectedlandingPageIdChange}
//         landingPages={landingPages.pages}
//       />

//       {landingPages.isFetching ? (
//         <div className='my-8 text-center'>
//           <Loader className='mx-auto animate-spin' />
//         </div>
//       ) : (
//         <div className='flex flex-col gap-8'>
//           {children}
//           <AiPrediction data={predictiveModelPredictionData} />
//         </div>
//       )}
//     </div>
//   )
// }

// export default SpeedPerformanceLayout

// Adding this empty export to make it a module beacuse I keep it commented out for now
export {}
