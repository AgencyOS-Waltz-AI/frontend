'use client'

import type React from 'react'
import { useState, useRef } from 'react'
import { UploadCloud } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

interface FontUploaderProps {
  onFileSelected: (file: File) => void
  onCancel: () => void
  fileInputRefGlobal?: React.RefObject<HTMLInputElement>
}

export default function FontUploader({
  onFileSelected,
  onCancel,
  fileInputRefGlobal
}: FontUploaderProps) {
  const [isDragging, setIsDragging] = useState(false)
  const localFileInputRef = useRef<HTMLInputElement>(null)
  const fileInputRef = fileInputRefGlobal || localFileInputRef
  const { toast } = useToast()

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0]
      handleFile(file)
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0]
      handleFile(file)
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleFile = (file: File) => {
    const validExtensions = ['.ttf', '.otf', '.woff']
    const fileExtension = file.name
      .substring(file.name.lastIndexOf('.'))
      .toLowerCase()

    const maxSizeInBytes = 15 * 1024 * 1024 // 15MB in bytes

    if (!validExtensions.includes(fileExtension)) {
      toast({
            title: "Please upload a valid font file (TTF, OTF, or WOFF)",
            variant: 'destructive',
          })
          
      return
    }

    if (file.size > maxSizeInBytes) {
      toast({
        title: 'File size exceeds 15MB limit',
        description: 'Please upload a file smaller than 15MB',
        variant: 'destructive'
      })
      return
    }

    onFileSelected(file)
  }

  const handleButtonClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className='w-full'>
      <div
        className={`flex min-h-[180px] w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-100 py-8 transition-colors ${
          isDragging ? 'bg-primary-50 border-primary-50' : 'bg-white hover:bg-primary-50'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleButtonClick}
        style={{ outline: 'none' }}
        tabIndex={0}
      >
        <input
          type='file'
          ref={fileInputRef}
          onChange={handleFileInput}
          accept='.ttf,.otf,.woff'
          className='hidden'
        />
        <div className='flex flex-col items-center'>
          <div className='mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-100'>
            <UploadCloud className='h-8 w-8 text-primary-500' />
          </div>
          <div className='text-center'>
            <div className='font-inter text-base font-regular text-gray-900'>
              Add a font or just drag and drop one
            </div>
            <div className='font-inter mt-1 text-xs font-regular text-gray-300'>
              TTF, OTF or WOFF (max. 15MB)
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}