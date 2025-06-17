import { Skeleton } from '@/components/ui/skeleton'

export const Loading = () => {
  return (
    <div className='flex min-h-screen items-center justify-center'>
      <div className='border-primary h-8 w-8 animate-spin rounded-full border-b-2'></div>
    </div>
  )
}

export function BookingCalendarSkeleton() {
  return (
    <div className='fixed inset-0 z-[100] bg-white'>
      <div className='flex h-full w-full items-center justify-center p-4'>
        <div className='flex w-full max-w-[1200px] flex-col overflow-hidden border bg-white/90 shadow-xl backdrop-blur-md lg:flex-row'>
          {/* Left: Booking details skeleton */}
          <div className='flex w-full flex-col items-start bg-white px-6 py-8 lg:w-[300px] lg:px-10 lg:py-12'>
            <div className='flex items-center space-x-4'>
              <div className='h-12 w-12 animate-pulse rounded-full bg-gray-200' />
              <div className='space-y-2'>
                <div className='h-4 w-32 animate-pulse rounded bg-gray-200' />
                <div className='h-3 w-24 animate-pulse rounded bg-gray-200' />
              </div>
            </div>
            <div className='mt-8 space-y-4'>
              {[1, 2, 3, 4].map(i => (
                <div key={i} className='flex items-center space-x-3'>
                  <div className='h-4 w-4 animate-pulse rounded bg-gray-200' />
                  <div className='h-4 w-32 animate-pulse rounded bg-gray-200' />
                </div>
              ))}
            </div>
          </div>
          {/* Center: Calendar skeleton */}
          <div className='w-full p-6 lg:w-[580px]'>
            <div className='mb-4 flex items-center justify-between'>
              <div className='h-8 w-32 animate-pulse rounded bg-gray-200' />
              <div className='h-8 w-24 animate-pulse rounded bg-gray-200' />
            </div>
            <div className='grid grid-cols-7 gap-2'>
              {Array.from({ length: 35 }).map((_, i) => (
                <div
                  key={i}
                  className='aspect-square animate-pulse rounded bg-gray-200'
                />
              ))}
            </div>
          </div>
          {/* Right: Time slots skeleton */}
          <div className='w-full p-6 lg:w-[320px]'>
            <div className='mb-4 h-8 w-32 animate-pulse rounded bg-gray-200' />
            <div className='space-y-2'>
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className='h-10 animate-pulse rounded bg-gray-200'
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function BookingListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className='flex flex-row items-center justify-between gap-4 overflow-x-auto border-t bg-white p-3 last:rounded-b-[inherit] md:p-4'
        >
          {/* Left column: Date, Time, Meeting Links */}
          <div className='flex min-w-[140px] flex-shrink-0 flex-col gap-2'>
            <Skeleton className='mb-1 h-6 w-28 rounded-md' /> {/* Date */}
            <Skeleton className='mb-2 h-4 w-32 rounded' /> {/* Time */}
            <div className='mb-1 flex items-center gap-2'>
              <Skeleton className='h-4 w-4 rounded' />
              <Skeleton className='h-4 w-24 rounded' />
            </div>
            <div className='flex items-center gap-2'>
              <Skeleton className='h-4 w-4 rounded' />
              <Skeleton className='h-4 w-20 rounded' />
            </div>
          </div>

          {/* Middle column: Title, Attendees */}
          <div className='flex min-w-0 flex-1 flex-col justify-center gap-2 px-4'>
            <Skeleton className='mb-2 h-6 w-3/4 rounded-md' /> {/* Title */}
            <Skeleton className='h-4 w-1/2 rounded' /> {/* Attendees */}
          </div>

          {/* Right column: Buttons */}
          <div className='flex flex-shrink-0 flex-row items-center gap-2'>
            <Skeleton className='h-9 w-32 rounded-full' /> {/* Cancel Event */}
            <Skeleton className='h-9 w-16 rounded-full' /> {/* Edit */}
          </div>
        </div>
      ))}
    </>
  )
}
