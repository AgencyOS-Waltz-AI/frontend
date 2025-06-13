'use client'

import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { CloudUpload, X } from 'lucide-react'
import { cn } from '@/lib/classMerge'
import Image from 'next/image'


interface SocialIconUploaderProps {
  onIconUpload: (icon: File | null) => void
}

export function SocialIconUploader({ onIconUpload }: SocialIconUploaderProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0]

        const isValidFormat = /\.(svg|png|jpe?g|gif)$/i.test(file.name)
        if (!isValidFormat) {
          alert('Please upload only SVG, PNG, JPG or GIF files.')
          return
        }

        if (file.size > 15 * 1024 * 1024) {
          alert('File size exceeds 15MB limit.')
          return
        }

        const url = URL.createObjectURL(file)
        setPreviewUrl(url)
        onIconUpload(file)
      }
    },
    [onIconUpload]
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/gif': ['.gif']
    },
    maxFiles: 1,
    onDragEnter: () => setIsDragging(true),
    onDragLeave: () => setIsDragging(false)
  })

  const removeImage = () => {
    setPreviewUrl(null)
    onIconUpload(null) // Optionally notify parent that image was removed
  }

  if (previewUrl) {
    return (
      <div className='relative w-full rounded-lg border p-4'>
        <button
          onClick={removeImage}
          className='absolute right-2 top-2 text-red-500 hover:text-red-700'
          aria-label='Remove uploaded image'
        >
          <X className='h-5 w-5' />
        </button>
        <Image
          src={previewUrl}
          alt='Uploaded social icon'
          className='mx-auto max-h-48 object-contain'
        />
      </div>
    )
  }

  return (
    <div
      {...getRootProps()}
      className={cn(
        'flex w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-6 transition-colors',
        isDragging || isDragActive
          ? 'border-[#66ABFF] bg-blue-50'
          : 'border-slate-200 hover:bg-slate-100'
      )}
    >
      <input {...getInputProps()} />
      <div className='flex flex-col items-center justify-center py-6 text-center'>
        <div className='mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100'>
          <CloudUpload className='h-6 w-6 text-blue-500' />
        </div>
        <h3 className='mb-1 text-sm sm:text-base font-medium text-[#1D2126] text-center'>
  Upload Icon For Social Media
</h3>
<p className='text-xs sm:text-sm text-slate-500 text-center'>
  SVG, PNG, JPG or GIF (max. 15MB)
</p>
      </div>
    </div>
  )
}
