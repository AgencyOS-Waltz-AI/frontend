'use client'

import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { cn } from '@/lib/classMerge'
import type { Logo } from './logotypes-section'
import { UploadCloud } from 'lucide-react'

interface LogoUploaderProps {
  onLogoUpload: (logo: Logo) => void
  className?: string
}

export function LogoUploader({ onLogoUpload, className }: LogoUploaderProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0]

        const isValidFormat = /\.(svg|png|jpe?g)$/i.test(file.name)
        if (!isValidFormat) {
          alert('Please upload only SVG, PNG, or JPEG files.')
          return
        }

        if (file.size > 15 * 1024 * 1024) {
          alert('File size exceeds 15MB limit.')
          return
        }

        const url = URL.createObjectURL(file)

        const newLogo: Logo = {
          id: crypto.randomUUID(),
          name: file.name,
          url: url,
          size: file.size
        }

        onLogoUpload(newLogo)
      }
    },
    [onLogoUpload]
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/svg+xml': ['.svg'],
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg']
    },
    maxFiles: 1
  })

  return (
    <div
      {...getRootProps()}
      className={cn(
        'flex min-h-[180px] w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#B2DDFF] py-8 transition-colors',
        isDragActive ? 'bg-[#F5F8FF]' : 'bg-white hover:bg-[#F5F8FF]',
        className
      )}
    >
      <input {...getInputProps()} />
      <div className='flex flex-col items-center'>
        <div className='mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#E9F3FF]'>
          <UploadCloud />
        </div>
        <div className='text-center'>
          <div className='font-inter text-[16px] font-medium leading-[24px] text-[#1D2126]'>
            Add a logo or just drag and drop one
          </div>
          <div className='font-inter mt-1 text-[12px] leading-[22px] text-[#9BA2AB]'>
            SVG, PNG, JPG or GIF (max. 15MB)
          </div>
        </div>
      </div>
    </div>
  )
}
