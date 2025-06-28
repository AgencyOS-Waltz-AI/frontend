// components/crm/CampaignDetailSkeleton.tsx
import { Skeleton } from '@/components/ui/skeleton'
import React from 'react'

export default function CampaignDetailSkeleton() {
  return (
    <div className='p-6'>
      <div className='mb-3 h-4 w-1/3 animate-pulse rounded bg-[#F3F4F6]' />
      <div className='flex flex-wrap items-center justify-between gap-3'>
        <Skeleton className='mb-4 h-8 w-1/4' />
        <div className='flex flex-wrap space-x-2'>
          <Skeleton className='h-10 w-32' />
          <Skeleton className='h-10 w-32' />
          <Skeleton className='h-10 w-32' />
        </div>
      </div>
      <hr className='border-0.5 my-4 border-[#E3E5E8]' />
      <div className='mb-3 grid gap-4 rounded-lg border border-[#E3E5E8] px-5 py-6'>
        <Skeleton className='mb-2 h-6 w-1/2' />
        <Skeleton className='mb-2 h-4 w-1/3' />
        <Skeleton className='mb-2 h-4 w-1/4' />
        <Skeleton className='mb-2 h-4 w-1/4' />
      </div>
      <div className='grid grid-cols-1 gap-4 pb-4 md:grid-cols-2 lg:grid-cols-4'>
        <Skeleton className='h-32 w-full' />
        <Skeleton className='h-32 w-full' />
        <Skeleton className='h-32 w-full' />
        <Skeleton className='h-32 w-full' />
      </div>
      <div className='mt-5'>
        <Skeleton className='mb-4 h-6 w-1/4' />
        <div className='grid grid-cols-1 gap-4 px-6 py-4 sm:grid-cols-2 xl:grid-cols-3'>
          <Skeleton className='h-20 w-full' />
          <Skeleton className='h-20 w-full' />
          <Skeleton className='h-20 w-full' />
          <Skeleton className='h-20 w-full' />
          <Skeleton className='h-20 w-full' />
          <Skeleton className='h-20 w-full' />
        </div>
      </div>
    </div>
  )
}
