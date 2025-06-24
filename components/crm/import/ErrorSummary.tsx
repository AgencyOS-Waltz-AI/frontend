'use client'

import { AlertTriangle } from 'lucide-react'

interface ErrorSummaryProps {
  failedCount: number
  errors: Array<{
    row: number
    error: string
  }>
}

export function ErrorSummary({ failedCount, errors }: ErrorSummaryProps) {
  if (failedCount === 0) return null

  return (
    <div className='rounded-lg border border-red-200 bg-red-50 p-4'>
      <div className='flex items-start gap-3'>
        <AlertTriangle className='mt-0.5 h-5 w-5 flex-shrink-0 text-red-500' />
        <div className='flex-1'>
          <h4 className='mb-2 font-medium text-red-900'>
            {failedCount} contact{failedCount !== 1 ? 's' : ''} couldn&apos;t be
            added
          </h4>
          <p className='mb-3 text-sm text-red-700'>
            Some contacts had validation errors or couldn&apos;t be processed.
          </p>
        </div>
      </div>

      {errors.length > 0 && (
        <div className='mt-4'>
          <h5 className='mb-2 font-medium text-red-900'>Sample errors:</h5>
          <div className='max-h-32 space-y-2 overflow-y-auto'>
            {errors.slice(0, 3).map((error, index) => (
              <div key={index} className='rounded bg-red-100 p-2 text-sm'>
                <span className='font-medium'>Row {error.row}:</span>{' '}
                {error.error}
              </div>
            ))}
            {errors.length > 3 && (
              <p className='text-sm text-red-600'>
                ... and {errors.length - 3} more errors.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
