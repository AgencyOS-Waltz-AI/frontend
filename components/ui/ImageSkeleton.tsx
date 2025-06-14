import React from 'react'

interface ImageSkeletonProps {
  className?: string
  aspectRatio?: 'square' | 'video' | 'portrait' | 'auto'
  showIcon?: boolean
}

export default function ImageSkeleton({
  className = '',
  aspectRatio = 'video',
  showIcon = true
}: ImageSkeletonProps) {
  const aspectClasses = {
    square: 'aspect-square',
    video: 'aspect-video',
    portrait: 'aspect-[3/4]',
    auto: ''
  }

  return (
    <div
      className={`flex-shrink-0 animate-pulse rounded-lg border bg-gray-200 ${aspectClasses[aspectRatio]} ${className}`}
    >
      <div className='flex h-full w-full items-center justify-center'>
        {showIcon && (
          <div className='h-8 w-8 text-gray-400'>
            <svg fill='currentColor' viewBox='0 0 20 20'>
              <path
                fillRule='evenodd'
                d='M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z'
                clipRule='evenodd'
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  )
}
