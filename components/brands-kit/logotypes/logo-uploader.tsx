'use client'

import { RefObject, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { cn } from '@/lib/classMerge'
import { Loader2, UploadCloud } from 'lucide-react'
import { Logo } from './types'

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
  const handleContainerClick = (e: React.MouseEvent) => {
    if (fileInputRef.current) {
      fileInputRef.current.click()
    }
  }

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

        onLogoUpload(file)
      }
    },
    [onLogoUpload]
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/gif': ['.gif'],
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg']
    },
    maxFiles: 1,
    noClick: true
  })

  return (
    <div
      {...getRootProps()}
      onClick={handleContainerClick}
      className={cn(
        'flex min-h-[180px] w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#B2DDFF] py-8 transition-colors',
        isDragActive ? 'bg-[#F5F8FF]' : 'bg-white hover:bg-[#F5F8FF]',
        className
      )}
    >
      <input {...getInputProps()} disabled={loading} ref={fileInputRef} />
      <div className='flex flex-col items-center'>
        <div className='mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#E9F3FF]'>
          {loading ? (
            <Loader2 className='h-4 w-4 animate-spin' />
          ) : (
            <UploadCloud className='h-4 w-4' />
          )}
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

// 'use client'

// import { RefObject, useCallback } from 'react'
// import { useDropzone } from 'react-dropzone'
// import { cn } from '@/lib/classMerge'
// import { Loader2, UploadCloud } from 'lucide-react'
// import { Logo } from './types'

// interface LogoUploaderProps {
//   onLogoUpload: (logo: File) => void
//   className?: string
//   loading: boolean
//   fileInputRef: RefObject<HTMLInputElement>
// }

// export function LogoUploader({
//   onLogoUpload,
//   className,
//   loading,
//   fileInputRef
// }: LogoUploaderProps) {
//   const onDrop = useCallback(
//     (acceptedFiles: File[]) => {
//       if (acceptedFiles.length > 0) {
//         const file = acceptedFiles[0]

//         const isValidFormat = /\.(svg|png|jpe?g)$/i.test(file.name)
//         if (!isValidFormat) {
//           alert('Please upload only SVG, PNG, or JPEG files.')
//           return
//         }

//         if (file.size > 15 * 1024 * 1024) {
//           alert('File size exceeds 15MB limit.')
//           return
//         }

//         onLogoUpload(file)
//       }
//     },
//     [onLogoUpload]
//   )

//   const { getRootProps, getInputProps, isDragActive } = useDropzone({
//     onDrop,
//     accept: {
//       'image/gif': ['.gif'],
//       'image/png': ['.png'],
//       'image/jpeg': ['.jpg', '.jpeg']
//     },
//   })

//   return (
//     <div
//       {...getRootProps()}
//       onClick={handleContainerClick}
//       className={cn(
//         'flex min-h-[180px] w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#B2DDFF] py-8 transition-colors',
//         isDragActive ? 'bg-[#F5F8FF]' : 'bg-white hover:bg-[#F5F8FF]',
//         className
//       )}
//     >
//       <input {...getInputProps()} disabled={loading} ref={fileInputRef} />
//       <div className='flex flex-col items-center'>
//         <div className='mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#E9F3FF]'>
//           {loading ? (
//             <Loader2 className='h-4 w-4 animate-spin' />
//           ) : (
//             <UploadCloud className='h-4 w-4' />
//           )}
//         </div>
//         <div className='text-center'>
//           <div className='font-inter text-[16px] font-medium leading-[24px] text-[#1D2126]'>
//             Add a logo or just drag and drop one
//           </div>
//           <div className='font-inter mt-1 text-[12px] leading-[22px] text-[#9BA2AB]'>
//             SVG, PNG, JPG or GIF (max. 15MB)
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }
