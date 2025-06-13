'use client'

import React, { useState, useRef } from 'react'
import { Loader, X } from 'lucide-react'
import Image from 'next/image'
import { useToast } from '@/hooks/use-toast' // Add this import

interface FileUploadModalProps {
  onClose: () => void
  onUpload: (file: File, folderName: string) => Promise<void>
  folders: { folder_name: string; path: string }[]
}

interface UploadResponse {
  message: string
  destination_path: string[]
}

const FileUploadModal: React.FC<FileUploadModalProps> = ({
  onClose,
  onUpload,
  folders
}) => {
  const [step, setStep] = useState<1 | 2>(1)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [selectedFolder, setSelectedFolder] = useState<string>(
    folders[0]?.folder_name || ''
  )
  const [previewUrl, setPreviewUrl] = useState<string>('')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isUploading, setIsUploading] = useState(false)
  const { toast } = useToast()

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) handleFileSelect(file)
  }

  const handleFileSelect = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file')
      return
    }

    setSelectedFile(file)
    setPreviewUrl(URL.createObjectURL(file))
    setStep(2)
  }

  const handleUpload = async () => {
    if (!selectedFile || !selectedFolder) {
      toast({
        title: 'Error',
        description: 'Please select a file and folder',
        variant: 'destructive',
        duration: 3000
      })
      return
    }

    try {
      setIsUploading(true)
      ;(await onUpload(
        selectedFile,
        selectedFolder
      )) as unknown as UploadResponse
    } catch (error) {
      console.error('Upload failed:', error)
      toast({
        title: 'Error',
        description: 'Failed to upload image',
        variant: 'destructive',
        duration: 3000
      })
    } finally {
      setIsUploading(false)
    }
  }

  const handleDiscard = () => {
    setSelectedFile(null)
    setPreviewUrl('')
    setStep(1)
  }

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50'>
      <div className='w-[560px] rounded-lg bg-white p-6'>
        <div className='mb-6 flex items-center justify-between'>
          <h2 className='text-xl font-semibold'>Upload your image</h2>
          <button onClick={onClose}>
            <X className='h-5 w-5' />
          </button>
        </div>

        {step === 1 && (
          <>
            <div className='mb-4'>
              <label className='mb-1 block text-sm font-medium'>Folder</label>
              <select
                value={selectedFolder}
                onChange={e => setSelectedFolder(e.target.value)}
                className='flex h-[48px] w-full items-center gap-4 rounded-lg border border-[#EDEDED] bg-white px-4 py-3 focus:outline-none focus:ring-1 focus:ring-blue-500'
              >
                {folders.map(folder => (
                  <option key={folder.path} value={folder.folder_name}>
                    {folder.folder_name}
                  </option>
                ))}
              </select>
            </div>

            <div
              className='flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-[#B9B7B7] bg-[#EDEDED] p-8'
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            >
              <div className='mb-4'>
                <div className='mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-50'>
                  <Image
                    src='/images/FileUpload.svg'
                    alt='Upload'
                    width={24}
                    height={24}
                  />
                </div>
              </div>
              <p className='mb-2'>Drag here to upload</p>
              <p className='mb-4 text-sm text-gray-500'>
                SVG, PNG, JPG or GIF (max. 15MB)
              </p>
              <p className='mb-4 text-sm'>Or upload from</p>
              <button
                onClick={() => fileInputRef.current?.click()}
                className='flex items-center gap-[10px] rounded-full border bg-white px-4 py-2'
              >
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='24'
                  height='24'
                  viewBox='0 0 24 24'
                  fill='none'
                  className='flex-shrink-0'
                >
                  <path
                    fillRule='evenodd'
                    clipRule='evenodd'
                    d='M18 3H6C3.79086 3 2 4.79086 2 7V15C2 17.2091 3.79086 19 6 19H18C20.2091 19 22 17.2091 22 15V7C22 4.79086 20.2091 3 18 3ZM6 4.5H18C19.3807 4.5 20.5 5.61929 20.5 7V15C20.5 16.3807 19.3807 17.5 18 17.5H6C4.61929 17.5 3.5 16.3807 3.5 15V7C3.5 5.61929 4.61929 4.5 6 4.5Z'
                    fill='#646363'
                  />
                  <path
                    d='M3 19.25C2.58579 19.25 2.25 19.5858 2.25 20C2.25 20.4142 2.58579 20.75 3 20.75H21C21.4142 20.75 21.75 20.4142 21.75 20C21.75 19.5858 21.4142 19.25 21 19.25H3Z'
                    fill='#646363'
                  />
                </svg>
                This device
              </button>
              <input
                ref={fileInputRef}
                type='file'
                className='hidden'
                accept='image/*'
                onChange={e => {
                  const file = e.target.files?.[0]
                  if (file) handleFileSelect(file)
                }}
              />
            </div>
          </>
        )}

        {step === 2 && (
          <div>
            <div className='mb-4'>
              <label className='mb-1 block text-sm font-medium'>Folder</label>
              <select
                value={selectedFolder}
                onChange={e => setSelectedFolder(e.target.value)}
                className='flex h-[48px] w-full items-center gap-4 rounded-lg border border-[#EDEDED] bg-white px-4 py-3 focus:outline-none focus:ring-1 focus:ring-blue-500'
              >
                {folders.map(folder => (
                  <option key={folder.path} value={folder.folder_name}>
                    {folder.folder_name}
                  </option>
                ))}
              </select>
            </div>

            <div className='flex h-[251px] flex-col items-center gap-4 rounded-lg border border-dashed border-[#2E6CFF] bg-[#EAF0FF] py-5'>
              <div className='overflow-hidden'>
                <Image
                  src={previewUrl}
                  alt='Preview'
                  className='h-[107px] w-[137px] flex-shrink-0 rounded-[4px] bg-gray-300 object-cover'
                  style={{
                    aspectRatio: '137/107'
                  }}
                />
              </div>

              <p className='text-base text-[#1C1C1C]'>
                Ready to upload this file?
              </p>

              <div className='flex gap-3'>
                {/* <button
                  onClick={handleUpload}
                  className='rounded-full bg-[#2E6CFF] px-6 py-2 text-white'
                >
                  Upload
                </button> */}
                <button
                  onClick={handleUpload}
                  disabled={isUploading}
                  className='flex items-center gap-2 rounded-full bg-[#2E6CFF] px-6 py-2 text-white disabled:opacity-50'
                >
                  {isUploading ? (
                    <>
                      <Loader className='h-4 w-4 animate-spin' />
                      <span>Uploading...</span>
                    </>
                  ) : (
                    'Upload'
                  )}
                </button>
                <button
                  onClick={handleDiscard}
                  className='rounded-full border border-[#EDEDED] bg-white px-6 py-2'
                >
                  Discard
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default FileUploadModal
