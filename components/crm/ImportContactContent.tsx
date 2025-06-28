'use client'

import Button from '@/components/ui/Button'
import { useImport } from '@/context/crm-context/importContactsContext'
import { StepIndicator } from '@/components/crm/StepIndicator'
import { UploadStep } from '@/components/crm/UploadStep'
import { PreviewStep } from './PreviewStep'
import { MapColumnsStep } from './MapColumns'
import { ProcessingStep } from './import/ProcessingStep'
import { ImportContacts } from '@/lib/crm-services'
import { useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { useLeads } from '@/hooks/business-logic-hooks/useLeads'
import { MainLoader } from '../ui/loading_'

export function ImportContactsContent() {
  const { toast } = useToast()
  const {
    currentStep,
    file,
    columnMappings,
    handleNext,
    handleBack,
    importOption
  } = useImport()
  const [loading, setIsLoading] = useState(false)
  const [taskId, setTaskId] = useState<string | null>(null)
  const [isInitialLoading, setIsInitialLoading] = useState(true)
  const { isLoading } = useLeads()

  const handleFileImport = async () => {
    if (!file || !columnMappings) {
      toast({
        variant: 'destructive',
        title: 'Import Failed',
        description: 'File or column mappings are missing. Please try again.'
      })
      return
    }

    setIsLoading(true)

    try {
      const response = await ImportContacts(
        file,
        columnMappings,
        importOption === 'existing',
        setIsLoading
      )

      if (response?.success && response?.task_id) {
        setTaskId(response.task_id)
        toast({
          title: 'Import Started',
          variant: 'success',
          description: 'Your contacts are being processed. Check back shortly.',
          className: 'bg-blue-50 border-blue-200 text-blue-600',
          duration: 10000
        })
      } else {
        toast({
          variant: 'default',
          title: 'Import Issue',
          description:
            'There was a problem with your import. Please check your contacts list for partial imports.',
          className: 'bg-yellow-50 border-yellow-200 text-yellow-600'
        })
      }
    } catch (error) {
      console.error('Import failed:', error)
      toast({
        variant: 'destructive',
        title: 'Import Failed',
        description: 'An error occurred while starting the import process.'
      })
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (!isLoading) {
      setIsInitialLoading(false)
    }
  }, [isLoading])

  if (isInitialLoading) {
    return (
      <div className='flex h-screen items-center justify-center'>
        <MainLoader />
      </div>
    )
  }

  // If we have a taskId, show the processing step
  if (taskId) {
    return (
      <div className='py-2'>
        <div className='mb-6'>
          <h1 className='mb-1 text-2xl font-bold'>Import Contacts</h1>
          <p className='text-[#5C6167]'>
            Processing your contacts. This may take a few minutes for large
            files.
          </p>
          <div className='my-4'>
            <hr />
          </div>
        </div>

        <ProcessingStep taskId={taskId} />
      </div>
    )
  }

  return (
    <div className='py-2'>
      <div className='mb-6'>
        <h1 className='mb-1 text-2xl font-bold'>Import Contacts</h1>
        <p className='text-[#5C6167]'>
          Make sure your file is properly formatted to help avoid errors and
          speed up the import process.
        </p>
        <div className='my-4'>
          <hr />
        </div>
      </div>

      <StepIndicator />

      {currentStep === 'upload' && <UploadStep />}
      {currentStep === 'map' && <MapColumnsStep />}
      {currentStep === 'preview' && <PreviewStep />}

      <div className='mt-8 flex justify-end'>
        {currentStep === 'preview' ? (
          <div className='flex gap-2'>
            <Button
              onClick={handleBack}
              className='h-[40px] w-[120px] rounded-full border border-gray-30 bg-white hover:bg-gray-100'
            >
              Back
            </Button>
            <Button
              onClick={handleFileImport}
              disabled={loading}
              className='h-[38px] w-[120px] rounded-full bg-primary-500 text-white hover:bg-primary-600'
            >
              {loading ? (
                <div className='flex w-full items-center justify-center'>
                  <Loader2 className='h-6 w-6 animate-spin' />
                </div>
              ) : (
                'Start Import'
              )}
            </Button>
          </div>
        ) : (
          <div className='flex gap-2'>
            {currentStep !== 'upload' && (
              <Button
                onClick={handleBack}
                className='h-[40px] w-[120px] rounded-full border border-gray-30 bg-white hover:bg-gray-100'
              >
                Back
              </Button>
            )}
            <Button
              onClick={handleNext}
              className={`h-[40px] w-[120px] rounded-full hover:bg-primary-600 ${
                !file ? 'bg-gray-300' : 'bg-primary-500'
              } text-white`}
              disabled={!file}
            >
              Next
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
