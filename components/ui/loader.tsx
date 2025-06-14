import { cn } from '@/lib/classMerge'
import React from 'react'

interface LoaderProps {
  size?: 'small' | 'medium' | 'large'
  className?: string
}

const Loader: React.FC<LoaderProps> = ({ size = 'medium', className }) => {
  const sizeClasses = {
    small: 'h-6 w-6',
    medium: 'h-10 w-10',
    large: 'h-16 w-16',
    sm: 'h-4 w-4', // 16px -figma approved
    md: 'h-5 w-5', // 20px -figma approved
    lg: 'h-6 w-6' // 24px -figma approved
  }

  return (
    <div className='flex items-center justify-center' role='status'>
      <div
        className={cn(
          'inline-block animate-spin rounded-full border-4 border-solid border-blue-500 border-r-transparent',
          sizeClasses[size],
          className
        )}
      >
        <span className='sr-only'>Loading...</span>
      </div>
    </div>
  )
}

export default Loader
