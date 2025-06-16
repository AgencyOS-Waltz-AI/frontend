import React from 'react'
import Image from 'next/image'
import Button from '@/components/ui/Button'

interface EmptyStateProps {
  imageSrc: string
  title: string
  description: string
  buttonText?: string
  buttonAction?: () => void
}

export default function EmptyState({
  imageSrc,
  title,
  description,
  buttonText,
  buttonAction
}: EmptyStateProps) {
  return (
    <div className='flex flex-col items-center justify-center py-12 text-center'>
      {/* Image */}
      <div className='mb-6'>
        <Image
          src={imageSrc}
          alt={title}
          width={148}
          height={124}
          className='opacity-80'
        />
      </div>

      {/* Title */}
      <h2 className='mb-2 text-xl font-semibold text-gray-800'>{title}</h2>

      {/* Description */}
      <p className='mb-8 max-w-md text-center text-gray-500'>{description}</p>

      {/* Action Button (Optional) */}
      {buttonText && buttonAction && (
        <Button
          // variant='primary'
          className='rounded-full bg-[#2E6CFF] px-6 py-2 text-white hover:bg-blue-600'
          onClick={buttonAction}
        >
          {buttonText}
        </Button>
      )}
    </div>
  )
}
