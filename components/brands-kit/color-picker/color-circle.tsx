'use client'

import { Loader2, X } from 'lucide-react'
import { useState } from 'react'

interface ColorCircleProps {
  color: string
  onRemove: () => void
  disabled?: boolean
  loading: boolean
}

export function ColorCircle({
  color,
  onRemove,
  disabled,
  loading
}: ColorCircleProps) {
  const [isHovered, setIsHovered] = useState(false)
  // console.log({loading})

  return (
    <div
      className={`flex flex-col items-center gap-1 ${disabled ? 'opacity-50' : ''}`}
    >
      <div
        className={`relative mt-4 flex h-12 w-12 items-center justify-center rounded-[28px] border border-gray-200 px-6 py-3`}
        style={{ backgroundColor: color }}
        onMouseEnter={() => !disabled && setIsHovered(true)}
        onMouseLeave={() => !disabled && setIsHovered(false)}
      >
        {!disabled && isHovered && (
          <button
            onClick={e => {
              e.stopPropagation()
              onRemove()
            }}
            className='absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full border border-gray-200 bg-white hover:bg-gray-100'
            aria-label='Remove color'
          >
            {loading ? (
              <Loader2 className='h-4 w-4 animate-spin' />
            ) : (
              <X className='h-4 w-4' />
            )}
          </button>
        )}
      </div>
      <span className='text-xs text-gray-600'>{color.toUpperCase()}</span>
    </div>
  )
}
