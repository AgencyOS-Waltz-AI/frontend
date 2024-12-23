// 'use client'
// import { useAnalytics } from '@/context/analytics-context/AnalyticsContext'
// import { Info, Loader, Monitor, Smartphone, Tablet } from 'lucide-react'
// import dynamic from 'next/dynamic'
// import Link from 'next/link'
// import { useParams } from 'next/navigation'
// import React from 'react'
// import Image from 'next/image'
// import {
//   formatImpactOnEngagementData,
//   device_type
// } from '@/context/analytics-context/types'
// import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

// const Chart = dynamic(() => import('react-apexcharts'), { ssr: false })

// interface ImpactOnEngagementGraphProps {
//   avg_time_on_page: boolean
//   title?: string
//   showExploreButton?: boolean
// }

// const ImpactOnEngagementGraph = ({
//   title = 'Impact on User Engagement',
//   showExploreButton = true
// }: ImpactOnEngagementGraphProps) => {
//   const params = useParams()
//   const { analyticsState, analyticsDispatch } = useAnalytics()
//   const { speed_performance } = analyticsState.analytics

//   const handleFilterChange = (device_type: device_type) => {
//     analyticsDispatch({
//       type: 'UPDATE_FILTERS',
//       payload: {
//         graphType: 'speed_performance',
//         filters: { device_type }
//       }
//     })
//   }

//   const getExploreLink = () => {
//     return `/subaccount/${params.subaccountId}/landings/${params.landingId}/analytics/speed-performance`
//   }

//   const { series, options } = formatImpactOnEngagementData(speed_performance)

//   return (
//     <div className='rounded-lg border border-slate-200 bg-white p-5 shadow-sm'>
//       <div className='border-slate-250 flex items-center gap-2 border-b pb-4'>
//         <div className='flex w-full items-center justify-between'>
//           {/* <div className='flex items-center gap-2'>
//           <h3 className='font-semibold capitalize text-slate-700'>{title}</h3>
//           <Info className='h-4 w-4 text-slate-500' />
//         </div> */}
//           <div className='flex items-center'>
//             <div className='mr-2 flex items-center gap-2'>
//               <Image
//                 src='/images/impactlogo.svg'
//                 alt='Impact on Engagement'
//                 width={48}
//                 height={48}
//               />
//               <h3 className='font-semibold capitalize text-slate-700'>
//                 {title}
//               </h3>
//             </div>
//             <Info className='h-4 w-4 text-slate-500' />
//           </div>
//           {showExploreButton && (
//             <Link
//               href={getExploreLink()}
//               className='rounded-md px-4 py-2 text-blue-600 hover:bg-blue-50'
//             >
//               Explore
//             </Link>
//           )}
//         </div>
//       </div>
//       {/* <div className='mb-4'> */}
//       <div className='my-4'>
//         <ToggleGroup
//           value={speed_performance.filters.device_type}
//           onValueChange={(value: device_type) => handleFilterChange(value)}
//           className='block w-fit rounded-none border *:rounded-none'
//           type='single'
//           disabled={speed_performance.isFetching}
//         >
//           <ToggleGroupItem value={device_type.desktop}>
//             <Monitor className='h-4 w-4' />
//           </ToggleGroupItem>
//           <ToggleGroupItem value={device_type.tab}>
//             <Tablet className='h-4 w-4' />
//           </ToggleGroupItem>
//           <ToggleGroupItem value={device_type.mobile}>
//             <Smartphone className='h-4 w-4' />
//           </ToggleGroupItem>
//         </ToggleGroup>
//       </div>
//       <div className='h-[400px] w-full'>
//         {speed_performance.isFetching ? (
//           <div className='flex h-full w-full items-center justify-center'>
//             <Loader className='animate-spin' />
//           </div>
//         ) : (
//           <Chart
//             options={options}
//             series={series}
//             type='scatter'
//             height='100%'
//           />
//         )}
//       </div>
//       {/* {avg_time_on_page && (
//         <div className='mt-4 flex gap-4'>
//           <div className='flex items-center gap-2'>
//             <div className='h-4 w-4 rounded bg-[#1DB118]/20'></div>
//             <span className='text-sm text-slate-600'>
//               {cumulativeData?.avg_time_on_page || '<2 seconds; Good'}
//             </span>
//           </div>
//           <div className='flex items-center gap-2'>
//             <div className='h-4 w-4 rounded bg-[#FFDE2E]/20'></div>
//             <span className='text-sm text-slate-600'>
//               {cumulativeData?.avg_time_on_page || '2-4 seconds; Average'}
//             </span>
//           </div>
//           <div className='flex items-center gap-2'>
//             <div className='h-4 w-4 rounded bg-[#FF542E]/20'></div>
//             <span className='text-sm text-slate-600'>
//               {cumulativeData?.avg_time_on_page || '>4 seconds; Bad'}
//             </span>
//           </div>
//         </div>
//       )} */}
//     </div>
//   )
// }

// export default ImpactOnEngagementGraph
