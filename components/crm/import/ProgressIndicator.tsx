'use client'

import { Loader2, CheckCircle, XCircle } from 'lucide-react'

interface ProgressIndicatorProps {
  status: 'pending' | 'processing' | 'completed' | 'failed'
  progress: {
    total: number
    successful: number
    failed: number
  }
  message?: string
}

export function ProgressIndicator({
  status,
  progress,
  message
}: ProgressIndicatorProps) {
  const percentage =
    progress.total > 0 ? (progress.successful / progress.total) * 100 : 0

  const getStatusIcon = () => {
    switch (status) {
      case 'pending':
        return <Loader2 className='h-6 w-6 animate-spin text-blue-500' />
      case 'processing':
        return <Loader2 className='h-6 w-6 animate-spin text-blue-500' />
      case 'completed':
        return <CheckCircle className='h-6 w-6 text-green-500' />
      case 'failed':
        return <XCircle className='h-6 w-6 text-red-500' />
      default:
        return <Loader2 className='h-6 w-6 animate-spin text-blue-500' />
    }
  }

  const getStatusText = () => {
    switch (status) {
      case 'pending':
        return 'Preparing import...'
      case 'processing':
        return 'Processing contacts...'
      case 'completed':
        return 'Import completed!'
      case 'failed':
        return 'Import failed'
      default:
        return 'Processing...'
    }
  }

  return (
    <div className='space-y-4'>
      <div className='flex items-center gap-3'>
        {getStatusIcon()}
        <div>
          <h3 className='font-medium text-gray-900'>{getStatusText()}</h3>
          {message && <p className='text-sm text-gray-600'>{message}</p>}
        </div>
      </div>

      <div className='space-y-2'>
        <div className='flex justify-between text-sm text-gray-600'>
          <span>
            {progress.successful} of {progress.total} contacts processed
          </span>
          <span>{Math.round(percentage)}%</span>
        </div>

        <div className='h-2 w-full rounded-full bg-gray-200'>
          <div
            className='h-2 rounded-full bg-blue-500 transition-all duration-300'
            style={{ width: `${percentage}%` }}
          />
        </div>

        <div className='flex gap-4 text-sm'>
          <span className='text-green-600'>
            ✓ {progress.successful} successful
          </span>
          {progress.failed > 0 && (
            <span className='text-red-600'>✗ {progress.failed} failed</span>
          )}
        </div>
      </div>
    </div>
  )
}
