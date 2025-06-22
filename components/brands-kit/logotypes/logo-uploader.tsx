'use client'

import { RefObject, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { cn } from '@/lib/classMerge'
import { Loader2, UploadCloud } from 'lucide-react'
import { Logo } from './types'
import { useToast } from '@/hooks/use-toast'

interface LogoUploaderProps {
  onLogoUpload: (logo: File) => void
  className?: string
  loading: boolean
  fileInputRef: RefObject<HTMLInputElement>
}

export function LogoUploader({
  onLogoUpload,
  className,
  loading,
  fileInputRef
}: LogoUploaderProps) {
  const { toast } = useToast()
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0]

        const isValidFormat = /\.(svg|png|jpe?g|gif)$/i.test(file.name)
        if (!isValidFormat) {
          toast({
            title: "Please upload only SVG, PNG, JPEG or GIF files.",
            variant: 'destructive',
          })
          return
        }

        if (file.size > 15 * 1024 * 1024) {
          toast({
            title: "File size exceeds 15MB limit.",
            variant: 'destructive',
          })
          
          return
        }



        onLogoUpload(file)
        
        // Clear the input value to allow selecting the same file again
        if (fileInputRef.current) {
          fileInputRef.current.value = ''
        }
      }
    },
    [onLogoUpload, fileInputRef]
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/gif': ['.gif'],
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg']
    },
    maxFiles: 1,
    noClick: true, // Disable dropzone's default click behavior
  })

  // Handle click to open file dialog
  const handleClick = () => {
    if (!loading && fileInputRef.current) {
      fileInputRef.current.click()
    }
  }

  return (
    <div
      {...getRootProps()}
      onClick={handleClick} // Add explicit click handler
      className={cn(
        'flex min-h-[180px] w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-100 py-8 transition-colors',
        isDragActive ? 'bg-primary-50 border-orange-200' : 'bg-white hover:bg-primary-50',
        loading && 'cursor-not-allowed opacity-50',
        className
      )}
    >
      <input {...getInputProps()} disabled={loading} ref={fileInputRef} />
      <div className='flex flex-col items-center'>
        <div className='mb-4 flex h-14 w-14 items-center justify-center text-primary-500 rounded-full bg-primary-100'>
          {loading ? (
            <Loader2 className='h-5 w-5 animate-spin' />
          ) : (
            <UploadCloud className='h-5 w-5' />
          )}
        </div>
        <div className='text-center'>
          <div className='font-inter text-base font-regular text-gray-900'>
            Add a logo or just drag and drop one
          </div>
          <div className='font-inter mt-1 text-xs text-gray-300'>
            SVG, PNG, JPG or GIF (max. 15MB)
          </div>
        </div>
      </div>
    </div>
  )
}
