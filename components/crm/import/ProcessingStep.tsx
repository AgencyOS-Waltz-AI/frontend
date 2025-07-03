'use client'

import { useEffect, useState } from 'react'
import { ProgressIndicator } from './ProgressIndicator'
import { ErrorSummary } from './ErrorSummary'
import Button from '@/components/ui/Button'
import { useRouter } from 'next/navigation'
import { useToast } from '@/hooks/use-toast'
import { getBackgroundTaskProgress } from '@/lib/crm-services'

interface ProcessingStepProps {
  taskId: string
}

interface ParsedDetails {
  processed_rows: number
  successful_submissions: number
  failed_submissions: number
  errors: Array<{
    row: number
    error: string
  }>
}

interface TaskProgress {
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED'
  details: string
  error: string | null
}

export function ProcessingStep({ taskId }: ProcessingStepProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [taskProgress, setTaskProgress] = useState<TaskProgress | null>(null)
  const [isPolling, setIsPolling] = useState(true)

  const pollTaskProgress = async () => {
    try {
      const data = await getBackgroundTaskProgress(taskId)

      if (!data) {
        throw new Error('Failed to fetch task progress')
      }

      setTaskProgress(data)

      // Stop polling if task is completed or failed
      if (data.status === 'COMPLETED' || data.status === 'FAILED') {
        setIsPolling(false)

        if (data.status === 'COMPLETED') {
          toast({
            title: 'Import Completed',
            description: `Successfully imported ${parsedDetails.successful_submissions} contacts!`,
            className: 'bg-green-50 border-green-200 text-green-600'
          })
        } else {
          toast({
            title: 'Import Failed',
            description: 'There was an error processing your import.',
            variant: 'destructive'
          })
        }
      }
    } catch (error) {
      console.error('Error polling task progress:', error)
      setIsPolling(false)
      toast({
        title: 'Error',
        description: 'Failed to check import progress.',
        variant: 'destructive'
      })
    }
  }

  useEffect(() => {
    // Start polling immediately
    pollTaskProgress()

    // Set up polling interval (every 3 seconds)
    const interval = setInterval(() => {
      if (isPolling) {
        pollTaskProgress()
      }
    }, 3000)

    return () => clearInterval(interval)
  }, [taskId, isPolling])

  const handleContinue = () => {
    router.push('/crm/main')
  }

  if (!taskProgress) {
    return (
      <div className='flex items-center justify-center py-12'>
        <div className='text-center'>
          <div className='mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-b-2 border-blue-500'></div>
          <p className='text-gray-600'>Initializing import...</p>
        </div>
      </div>
    )
  }

  let parsedDetails: ParsedDetails
  try {
    parsedDetails = JSON.parse(taskProgress.details) as ParsedDetails
  } catch (error) {
    console.error('Failed to parse task details:', error)
    // Return early to prevent further errors
    return (
      <div className='space-y-6'>
        <div className='rounded-lg border border-yellow-200 bg-yellow-50 p-4'>
          <h4 className='mb-2 font-medium text-yellow-900'>
            Import Status: {taskProgress.status}
          </h4>
          <p className='text-sm text-yellow-700'>
            {taskProgress.error || 'Unable to display detailed progress information.'}
          </p>
        </div>
        <div className='flex justify-end'>
          <Button
            onClick={handleContinue}
            className='rounded-md bg-primary-500 px-6 py-2 text-white hover:bg-primary-600'
          >
            Continue to CRM
          </Button>
        </div>
      </div>
    )
  }

  const progress = {
    total: parsedDetails.processed_rows,
    successful: parsedDetails.successful_submissions,
    failed: parsedDetails.failed_submissions
  }

  const status = taskProgress.status.toLowerCase() as
    | 'pending'
    | 'processing'
    | 'completed'
    | 'failed'

  return (
    <div className='space-y-6'>
      <ProgressIndicator
        status={status}
        progress={progress}
        message={isPolling ? 'Checking progress...' : undefined}
      />

      {taskProgress.status === 'COMPLETED' && (
        <div className='rounded-lg border border-green-200 bg-green-50 p-4'>
          <h4 className='mb-2 font-medium text-green-900'>
            Import completed successfully!
          </h4>
          <p className='text-sm text-green-700'>
            {parsedDetails.successful_submissions} contacts were imported
            successfully.
          </p>
        </div>
      )}

      <ErrorSummary
        failedCount={parsedDetails.failed_submissions}
        errors={parsedDetails.errors}
      />

      {taskProgress.status === 'COMPLETED' && (
        <div className='flex justify-end'>
          <Button
            onClick={handleContinue}
            className='rounded-md bg-primary-500 px-6 py-2 text-white hover:bg-primary-600'
          >
            Continue to CRM
          </Button>
        </div>
      )}
    </div>
  )
}
