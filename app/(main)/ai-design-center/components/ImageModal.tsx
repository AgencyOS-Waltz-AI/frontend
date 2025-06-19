'use client'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { useToast } from '@/hooks/use-toast'
import { getAgencyUserData } from '@/app/(main)/agency/(auth)/helper'
import { useImageAssets } from '@/hooks/business-logic-hooks/useImageAssets'
import { User } from '../lib/types'
import SaveImagePopUp from './SaveImagePopUp'
import { useIsMobile } from '@/hooks/use-mobile'

interface ImageItem {
  id: string
  url: string
  title: string
  category: string
  prompt?: string
  quality?: 'super' | 'ultra'
  aspect_ratio?: string
  output_quality?: 'super' | 'ultra'
  metadata?: {
    prompt: string
    quality: 'super' | 'ultra'
    aspect_ratio: string
    num_outputs: number
    output_quality: number
    num_inference_steps: number
  }
}

interface ImageModalProps {
  image: ImageItem | null
  onClose: () => void
  onImageGenerated?: (newImage: ImageItem) => void
  onImageDelete?: (imageUrl: string) => void
  handleEdit?: (url: string) => void
}

export default function ImageModal({
  image,
  onClose,
  handleEdit
  // onImageGenerated,
  // onImageDelete
}: ImageModalProps) {
  const isMobile = useIsMobile()
  const textRef = useRef<HTMLParagraphElement>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [currentImage, setCurrentImage] = useState<ImageItem | null>(image)
  const [isSaveImageModalOpen, setIsSaveImageModalOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const { toast } = useToast()
  const {
    assetFolders,
    isAssetFilesLoading,
    createAssetFolder,
    handleUploadImageFromUrl
  } = useImageAssets({
    shouldFetchFolders: true
  })
  useEffect(() => {
    setCurrentImage(image)
  }, [image])

  useEffect(() => {
    const getUser = () => {
      const response = getAgencyUserData()
      if (response) {
        setCurrentUser({
          id: response?.userId,
          Agency: {
            id: response.agencyId,
            AgencyUser: [
              {
                id: response?.id,
                userId: response.userId,
                agencyId: response.agencyId,
                roleName: response.roleName
              }
            ]
          }
        })
      }
    }
    getUser()
  }, [])

  // if (!image) return null
  if (!currentImage) return null

  const handleCopy = () => {
    const text = textRef.current?.textContent
    if (text) {
      navigator.clipboard
        .writeText(text)
        .then(() => {
          toast({
            title: 'Copied',
            description: 'Text has been copied to clipboard'
          })
        })
        .catch(err => {
          console.error('Failed to copy:', err)
        })
    }
  }

  const handleDownload = async () => {
    try {
      const response = await fetch(currentImage.url)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${currentImage.title || 'generated-image'}-${currentImage.id}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Error downloading image:', error)
    }
  }

  const handleReuse = () => {
    const params = new URLSearchParams({
      prompt: currentImage?.prompt || '',
      quality: currentImage?.quality || 'super',
      aspectRatio: currentImage?.aspect_ratio || '1:1'
    })

    router.push(`/ai-design-center/generate-image?${params.toString()}`)
  }

  // const handleEdit = () => {
  //   if (currentImage) {
  //     router.push(`/ai-design-center/image-editor?imageUrl=${encodeURIComponent(currentImage.url)}`)
  //   }
  // }

  const isMainRoute = pathname === '/ai-design-center/main'

  const agencyId = currentUser?.Agency?.id || ''
  const agencyUserId = currentUser?.Agency?.AgencyUser[0]?.id || ''

  const handleCreateFolder = async (folderName: string) => {
    const response = await createAssetFolder({
      agency_id: agencyId,
      folder_name: folderName,
      agency_user_id: agencyUserId
    })

    toast({
      title: response?.message ? 'Success' : 'Error',
      description: response?.message,
      variant: response?.message ? 'default' : 'destructive',
      duration: 3000
    })
  }

  const handleUpload = async (
    selectedFile: File | string | null,
    imageName: string,
    selectedAssetId: string
  ) => {
    if (!selectedFile || !selectedAssetId) {
      toast({
        title: 'Error',
        description: 'Please select a file and folder',
        variant: 'destructive',
        duration: 3000
      })
      return
    }

    try {
      // setIsSaving(true)
      await handleUploadImageFromUrl(selectedFile as string, selectedAssetId, {
        content_type: 'url',
        image_category: 'mygenerated',
        image_name: imageName,
        size: 1,
        format: 'jpg',
        alt_text: imageName,
        pre_generated: false,
        aspect_ratio: currentImage?.aspect_ratio,
        prompt: currentImage?.prompt,
        image_quality: currentImage?.quality
      })

      toast({
        title: 'Success',
        description: 'Image uploaded successfully',
        duration: 3000
      })
    } catch (error) {
      console.log('Error while uploading images', error)
      toast({
        title: 'Error',
        description: 'Failed to upload image',
        variant: 'destructive',
        duration: 3000
      })
    } finally {
      // setIsSaving(false)
      setIsSaveImageModalOpen(false)
    }
  }

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-[#141619]/50'>
      {isMobile ? (
        <div className='flex flex-col h-[100%] w-[100%] bg-[#141619] text-white justify-between px-5 py-3'>
          <div className='flex justify-between pb-3 border-b border-b-[#2D3239]'>
            <p className='text-[16px] font-semibold'>Image Preview</p>
            <button
              onClick={onClose}
              className='self-end rounded-[28px] p-1'
            >
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='24'
                height='24'
                viewBox='0 0 24 24'
                fill='none'
              >
                <path
                  d='M6.53033 5.46967C6.23744 5.17678 5.76256 5.17678 5.46967 5.46967C5.17678 5.76256 5.17678 6.23744 5.46967 6.53033L10.9393 12L5.46967 17.4697C5.17678 17.7626 5.17678 18.2374 5.46967 18.5303C5.76256 18.8232 6.23744 18.8232 6.53033 18.5303L12 13.0607L17.4697 18.5303C17.7626 18.8232 18.2374 18.8232 18.5303 18.5303C18.8232 18.2374 18.8232 17.7626 18.5303 17.4697L13.0607 12L18.5303 6.53033C18.8232 6.23744 18.8232 5.76256 18.5303 5.46967C18.2374 5.17678 17.7626 5.17678 17.4697 5.46967L12 10.9393L6.53033 5.46967Z'
                  fill='#E3E5E8'
                />
              </svg>
            </button>
          </div>
          <div className='h-full overflow-hidden bg-[#1A1C20]/60 rounded-2xl mt-6'>
            <Image
              src={currentImage.url}
              alt={currentImage.title}
              // width={640}
              // height={480}
              fill
              className='!relative h-full min-w-[250px] rounded-lg object-contain'
              sizes='640px'
              priority
            />
          </div>
          <div className='h-full w-full'>
            <div>
              <h4 className='mt-6 mb-2 text-lg font-bold'>Quick Actions</h4>
              <div className='flex gap-3'>
                {isMainRoute ? (
                  <>
                    <button
                      className='flex w-[86px] flex-col items-center gap-2 rounded-[8px] bg-[#353A41] bg-[#353A41]/90 px-0 py-2 text-base'
                      onClick={handleReuse}
                    // onClick={handleRecreate}
                    // disabled={isGenerating}
                    >
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='24'
                        height='24'
                        viewBox='0 0 24 24'
                        fill='none'
                      >
                        <path
                          fillRule='evenodd'
                          clipRule='evenodd'
                          d='M8.26641 2.51109C8.51857 1.82964 9.48241 1.82964 9.73457 2.51109L10.0836 3.45441C10.1629 3.66866 10.3318 3.83758 10.5461 3.91686L11.4894 4.26592C12.1709 4.51808 12.1709 5.48192 11.4894 5.73408L10.5461 6.08314C10.3318 6.16242 10.1629 6.33134 10.0836 6.54559L9.73457 7.48891C9.48241 8.17037 8.51857 8.17036 8.26641 7.48891L7.91735 6.54559C7.83807 6.33134 7.66915 6.16242 7.4549 6.08314L6.51158 5.73408C5.83012 5.48192 5.83012 4.51808 6.51158 4.26592L7.4549 3.91686C7.66915 3.83758 7.83807 3.66866 7.91735 3.45441L8.26641 2.51109ZM8.56478 5C8.72902 4.87513 8.87562 4.72853 9.00049 4.56429C9.12536 4.72853 9.27196 4.87513 9.4362 5C9.27196 5.12487 9.12536 5.27147 9.00049 5.43571C8.87562 5.27147 8.72902 5.12487 8.56478 5Z'
                          fill='#E3E5E8'
                        />
                        <path
                          fillRule='evenodd'
                          clipRule='evenodd'
                          d='M4.02336 14.9726L14.2305 4.76552C15.6112 3.3848 17.8498 3.3848 19.2305 4.76551C20.6112 6.14623 20.6112 8.3848 19.2305 9.76552L9.02336 19.9726C8.83583 20.1602 8.58147 20.2655 8.31626 20.2655H4.73047C4.17818 20.2655 3.73047 19.8178 3.73047 19.2655V15.6797C3.73047 15.4145 3.83583 15.1602 4.02336 14.9726ZM5.23047 18.7655V15.8868L15.2911 5.82618C16.0861 5.03125 17.3749 5.03125 18.1698 5.82617C18.9647 6.6211 18.9647 7.90993 18.1698 8.70486L8.10915 18.7655H5.23047Z'
                          fill='#E3E5E8'
                        />
                        <path
                          d='M15.4264 16.8883C14.8585 17.0984 14.8585 17.9016 15.4264 18.1117L16.2125 18.4026C16.391 18.4687 16.5318 18.6095 16.5979 18.788L16.8888 19.5741C17.0989 20.142 17.9021 20.142 18.1122 19.5741L18.4031 18.788C18.4692 18.6095 18.6099 18.4687 18.7885 18.4026L19.5746 18.1117C20.1425 17.9016 20.1425 17.0984 19.5746 16.8883L18.7885 16.5974C18.6099 16.5313 18.4692 16.3905 18.4031 16.212L18.1122 15.4259C17.9021 14.858 17.0989 14.858 16.8888 15.4259L16.5979 16.212C16.5318 16.3905 16.391 16.5313 16.2125 16.5974L15.4264 16.8883Z'
                          fill='#E3E5E8'
                        />
                      </svg>
                      Reuse
                    </button>
                  </>
                ) : (
                  <>
                    <button className='flex w-[86px] flex-col items-center gap-2 rounded-[8px]  bg-[#353A41] px-0 py-2 text-base  bg-[#353A41]/90'
                      onClick={() => {
                        handleEdit?.(currentImage?.url)
                        onClose?.()
                      }}
                    >
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='24'
                        height='24'
                        viewBox='0 0 24 24'
                        fill='none'
                      >
                        <path
                          fillRule='evenodd'
                          clipRule='evenodd'
                          d='M8.26641 2.51109C8.51857 1.82964 9.48241 1.82964 9.73457 2.51109L10.0836 3.45441C10.1629 3.66866 10.3318 3.83758 10.5461 3.91686L11.4894 4.26592C12.1709 4.51808 12.1709 5.48192 11.4894 5.73408L10.5461 6.08314C10.3318 6.16242 10.1629 6.33134 10.0836 6.54559L9.73457 7.48891C9.48241 8.17037 8.51857 8.17036 8.26641 7.48891L7.91735 6.54559C7.83807 6.33134 7.66915 6.16242 7.4549 6.08314L6.51158 5.73408C5.83012 5.48192 5.83012 4.51808 6.51158 4.26592L7.4549 3.91686C7.66915 3.83758 7.83807 3.66866 7.91735 3.45441L8.26641 2.51109ZM8.56478 5C8.72902 4.87513 8.87562 4.72853 9.00049 4.56429C9.12536 4.72853 9.27196 4.87513 9.4362 5C9.27196 5.12487 9.12536 5.27147 9.00049 5.43571C8.87562 5.27147 8.72902 5.12487 8.56478 5Z'
                          fill='#E3E5E8'
                        />
                        <path
                          fillRule='evenodd'
                          clipRule='evenodd'
                          d='M4.02336 14.9726L14.2305 4.76552C15.6112 3.3848 17.8498 3.3848 19.2305 4.76551C20.6112 6.14623 20.6112 8.3848 19.2305 9.76552L9.02336 19.9726C8.83583 20.1602 8.58147 20.2655 8.31626 20.2655H4.73047C4.17818 20.2655 3.73047 19.8178 3.73047 19.2655V15.6797C3.73047 15.4145 3.83583 15.1602 4.02336 14.9726ZM5.23047 18.7655V15.8868L15.2911 5.82618C16.0861 5.03125 17.3749 5.03125 18.1698 5.82617C18.9647 6.6211 18.9647 7.90993 18.1698 8.70486L8.10915 18.7655H5.23047Z'
                          fill='#E3E5E8'
                        />
                        <path
                          d='M15.4264 16.8883C14.8585 17.0984 14.8585 17.9016 15.4264 18.1117L16.2125 18.4026C16.391 18.4687 16.5318 18.6095 16.5979 18.788L16.8888 19.5741C17.0989 20.142 17.9021 20.142 18.1122 19.5741L18.4031 18.788C18.4692 18.6095 18.6099 18.4687 18.7885 18.4026L19.5746 18.1117C20.1425 17.9016 20.1425 17.0984 19.5746 16.8883L18.7885 16.5974C18.6099 16.5313 18.4692 16.3905 18.4031 16.212L18.1122 15.4259C17.9021 14.858 17.0989 14.858 16.8888 15.4259L16.5979 16.212C16.5318 16.3905 16.391 16.5313 16.2125 16.5974L15.4264 16.8883Z'
                          fill='#E3E5E8'
                        />
                      </svg>
                      Edit
                    </button>
                    <button
                      className='flex w-[86px] flex-col items-center gap-2 rounded-[8px] bg-[#353A41] bg-[#353A41]/90 px-0 py-2 text-base'
                      onClick={() =>
                        setIsSaveImageModalOpen(!isSaveImageModalOpen)
                      }
                    >
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='24'
                        height='24'
                        viewBox='0 0 24 24'
                        fill='none'
                      >
                        <path
                          d='M9 6.25C8.58579 6.25 8.25 6.58579 8.25 7C8.25 7.41421 8.58579 7.75 9 7.75H15C15.4142 7.75 15.75 7.41421 15.75 7C15.75 6.58579 15.4142 6.25 15 6.25H9Z'
                          fill='#E3E5E8'
                        />
                        <path
                          fillRule='evenodd'
                          clipRule='evenodd'
                          d='M3.25 7C3.25 4.37665 5.37665 2.25 8 2.25H13.6659C14.9995 2.25 16.2716 2.81061 17.1715 3.79485L19.5056 6.3478C20.3061 7.22332 20.75 8.36667 20.75 9.55295V17C20.75 19.6234 18.6234 21.75 16 21.75H8C5.37665 21.75 3.25 19.6234 3.25 17V7ZM19.25 17C19.25 18.5368 18.1833 19.8245 16.75 20.163V18C16.75 16.4812 15.5188 15.25 14 15.25H10C8.48122 15.25 7.25 16.4812 7.25 18V20.163C5.81665 19.8245 4.75 18.5368 4.75 17V7C4.75 5.20507 6.20507 3.75 8 3.75H13.6659C14.5783 3.75 15.4488 4.13358 16.0645 4.807L18.3986 7.35995C18.9463 7.95899 19.25 8.74128 19.25 9.55295V17ZM8.75 18V20.25H15.25V18C15.25 17.3096 14.6904 16.75 14 16.75H10C9.30964 16.75 8.75 17.3096 8.75 18Z'
                          fill='#E3E5E8'
                        />
                      </svg>
                      Save
                    </button>
                    <button
                      className='flex w-[86px] flex-col items-center gap-2 rounded-[8px] bg-[#353A41] bg-[#353A41]/90 px-0 py-2 text-base'
                      onClick={handleDownload}
                    >
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='24'
                        height='24'
                        viewBox='0 0 24 24'
                        fill='none'
                      >
                        <path
                          d='M12.75 3C12.75 2.58579 12.4142 2.25 12 2.25C11.5858 2.25 11.25 2.58579 11.25 3V11.1893L10.5303 10.4697C10.2374 10.1768 9.76256 10.1768 9.46967 10.4697C9.17678 10.7626 9.17678 11.2374 9.46967 11.5303L11.4697 13.5303C11.7626 13.8232 12.2374 13.8232 12.5303 13.5303L14.5303 11.5303C14.8232 11.2374 14.8232 10.7626 14.5303 10.4697C14.2374 10.1768 13.7626 10.1768 13.4697 10.4697L12.75 11.1893V3Z'
                          fill='#E3E5E8'
                        />
                        <path
                          d='M3.75 15C3.75 13.7574 4.75736 12.75 6 12.75C6.41421 12.75 6.75 12.4142 6.75 12C6.75 11.5858 6.41421 11.25 6 11.25C3.92893 11.25 2.25 12.9289 2.25 15V17C2.25 19.6234 4.37665 21.75 7 21.75H17C19.6234 21.75 21.75 19.6234 21.75 17V15C21.75 12.9289 20.0711 11.25 18 11.25C17.5858 11.25 17.25 11.5858 17.25 12C17.25 12.4142 17.5858 12.75 18 12.75C19.2426 12.75 20.25 13.7574 20.25 15V17C20.25 18.7949 18.7949 20.25 17 20.25H7C5.20507 20.25 3.75 18.7949 3.75 17V15Z'
                          fill='#E3E5E8'
                        />
                      </svg>
                      Download
                    </button>
                  </>
                )}
              </div>
            </div>
            <h3 className='text-lg font-bold mt-6'>Image Prompt</h3>
            <div className='flex items-center justify-between mt-0'>
              <p className='text-sm truncate' ref={textRef}>
                {currentImage?.prompt}
              </p>
              <button className='p-1' onClick={handleCopy}>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='20'
                  height='20'
                  viewBox='0 0 20 20'
                  fill='none'
                >
                  <path
                    d='M2.70801 6.45837C2.70801 4.73248 4.10712 3.33337 5.83301 3.33337H8.13555C9.04782 3.33337 9.91453 3.73201 10.5082 4.42465L11.5371 5.62504H9.89079L9.55916 5.23814C9.20294 4.82255 8.68291 4.58337 8.13555 4.58337H5.83301C4.79747 4.58337 3.95801 5.42284 3.95801 6.45837V11.4584C3.95801 12.4939 4.79747 13.3334 5.83301 13.3334H6.66634V14.5834H5.83301C4.10712 14.5834 2.70801 13.1843 2.70801 11.4584V6.45837Z'
                    fill='#E3E5E8'
                  />
                  <path
                    fillRule='evenodd'
                    clipRule='evenodd'
                    d='M10.833 6.66671C9.10712 6.66671 7.70801 8.06582 7.70801 9.79171V14.7917C7.70801 16.5176 9.10712 17.9167 10.833 17.9167H14.1663C15.8922 17.9167 17.2913 16.5176 17.2913 14.7917V10.9943C17.2913 10.2483 17.0245 9.52696 16.539 8.96057L15.5082 7.75798C14.9145 7.06534 14.0478 6.66671 13.1356 6.66671H10.833ZM8.95801 9.79171C8.95801 8.75617 9.79747 7.91671 10.833 7.91671H13.1356C13.6829 7.91671 14.2029 8.15589 14.5592 8.57147L15.5899 9.77406C15.8812 10.1139 16.0413 10.5467 16.0413 10.9943V14.7917C16.0413 15.8272 15.2019 16.6667 14.1663 16.6667H10.833C9.79747 16.6667 8.95801 15.8272 8.95801 14.7917V9.79171Z'
                    fill='#E3E5E8'
                  />
                </svg>
              </button>
            </div>
            <div>
              <h4 className='mb-2 text-lg font-bold mt-6'>Aspect Ratio</h4>
              <p className='font-normal'>{currentImage?.aspect_ratio}</p>
            </div>
            <div>
              <h4 className='mb-2 text-lg font-bold'>
                Image quality
              </h4>
              <p className='font-normal capitalize'>{currentImage?.quality || currentImage?.output_quality}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className='flex h-[70%] max-w-[80%] rounded-2xl bg-[#141619] text-white justify-between '>
          {/* Left side - Image */}
          <div className='p-8'>
            <div className='h-full overflow-hidden'>
              <Image
                src={currentImage.url}
                alt={currentImage.title}
                // width={640}
                // height={480}
                fill
                className='!relative h-full min-w-[250px] rounded-lg object-contain'
                sizes='640px'
                priority
              />
            </div>
          </div>

          {/* Right side - Details */}
          <div className='max-w-[50%] min-w-[300px]'>
            {/* Header */}
            <div className='flex min-w-[300px] items-center justify-end px-4 pt-4'>
              <div className='flex justify-end'>
                <button
                  onClick={onClose}
                  className='self-end rounded-[28px] bg-[#1D2126] p-1'
                >
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='24'
                    height='24'
                    viewBox='0 0 24 24'
                    fill='none'
                  >
                    <path
                      d='M6.53033 5.46967C6.23744 5.17678 5.76256 5.17678 5.46967 5.46967C5.17678 5.76256 5.17678 6.23744 5.46967 6.53033L10.9393 12L5.46967 17.4697C5.17678 17.7626 5.17678 18.2374 5.46967 18.5303C5.76256 18.8232 6.23744 18.8232 6.53033 18.5303L12 13.0607L17.4697 18.5303C17.7626 18.8232 18.2374 18.8232 18.5303 18.5303C18.8232 18.2374 18.8232 17.7626 18.5303 17.4697L13.0607 12L18.5303 6.53033C18.8232 6.23744 18.8232 5.76256 18.5303 5.46967C18.2374 5.17678 17.7626 5.17678 17.4697 5.46967L12 10.9393L6.53033 5.46967Z'
                      fill='#E3E5E8'
                    />
                  </svg>
                </button>
              </div>
            </div>
            <h3 className='text-lg font-bold'>Image Prompt</h3>

            {/* Details Content */}
            <div className='space-y-6 pr-10'>
              {/* Check Image Section */}
              <div className='flex items-center justify-between'>
                <span className='text-sm truncate' ref={textRef}>
                  {/* Check your Image Here */}
                  {currentImage?.prompt}
                </span>
                <button className='p-1' onClick={handleCopy}>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='20'
                    height='20'
                    viewBox='0 0 20 20'
                    fill='none'
                  >
                    <path
                      d='M2.70801 6.45837C2.70801 4.73248 4.10712 3.33337 5.83301 3.33337H8.13555C9.04782 3.33337 9.91453 3.73201 10.5082 4.42465L11.5371 5.62504H9.89079L9.55916 5.23814C9.20294 4.82255 8.68291 4.58337 8.13555 4.58337H5.83301C4.79747 4.58337 3.95801 5.42284 3.95801 6.45837V11.4584C3.95801 12.4939 4.79747 13.3334 5.83301 13.3334H6.66634V14.5834H5.83301C4.10712 14.5834 2.70801 13.1843 2.70801 11.4584V6.45837Z'
                      fill='#E3E5E8'
                    />
                    <path
                      fillRule='evenodd'
                      clipRule='evenodd'
                      d='M10.833 6.66671C9.10712 6.66671 7.70801 8.06582 7.70801 9.79171V14.7917C7.70801 16.5176 9.10712 17.9167 10.833 17.9167H14.1663C15.8922 17.9167 17.2913 16.5176 17.2913 14.7917V10.9943C17.2913 10.2483 17.0245 9.52696 16.539 8.96057L15.5082 7.75798C14.9145 7.06534 14.0478 6.66671 13.1356 6.66671H10.833ZM8.95801 9.79171C8.95801 8.75617 9.79747 7.91671 10.833 7.91671H13.1356C13.6829 7.91671 14.2029 8.15589 14.5592 8.57147L15.5899 9.77406C15.8812 10.1139 16.0413 10.5467 16.0413 10.9943V14.7917C16.0413 15.8272 15.2019 16.6667 14.1663 16.6667H10.833C9.79747 16.6667 8.95801 15.8272 8.95801 14.7917V9.79171Z'
                      fill='#E3E5E8'
                    />
                  </svg>
                </button>
              </div>

              {/* Aspect Ratio */}
              <div>
                <h4 className='mb-2 text-lg font-bold'>Aspect Ratio</h4>
                <p className='font-normal'>{currentImage?.aspect_ratio}</p>
              </div>

              {/* Image Quality */}
              <div>
                <h4 className='mb-2 text-lg font-bold  '>
                  Image quality
                </h4>
                <p className='font-normal capitalize'>{currentImage?.quality || currentImage?.output_quality}</p>
              </div>

              {/* Quick Actions */}
              <div>
                <h4 className='mb-2 text-lg font-bold'>Quick Actions</h4>
                <div className='flex gap-3'>
                  {isMainRoute ? (
                    <>
                      <button
                        className='flex w-[86px] flex-col items-center gap-2 rounded-[8px] bg-[#353A41] bg-[#353A41]/90 px-0 py-2 text-base'
                        onClick={handleReuse}
                      // onClick={handleRecreate}
                      // disabled={isGenerating}
                      >
                        <svg
                          xmlns='http://www.w3.org/2000/svg'
                          width='24'
                          height='24'
                          viewBox='0 0 24 24'
                          fill='none'
                        >
                          <path
                            fillRule='evenodd'
                            clipRule='evenodd'
                            d='M8.26641 2.51109C8.51857 1.82964 9.48241 1.82964 9.73457 2.51109L10.0836 3.45441C10.1629 3.66866 10.3318 3.83758 10.5461 3.91686L11.4894 4.26592C12.1709 4.51808 12.1709 5.48192 11.4894 5.73408L10.5461 6.08314C10.3318 6.16242 10.1629 6.33134 10.0836 6.54559L9.73457 7.48891C9.48241 8.17037 8.51857 8.17036 8.26641 7.48891L7.91735 6.54559C7.83807 6.33134 7.66915 6.16242 7.4549 6.08314L6.51158 5.73408C5.83012 5.48192 5.83012 4.51808 6.51158 4.26592L7.4549 3.91686C7.66915 3.83758 7.83807 3.66866 7.91735 3.45441L8.26641 2.51109ZM8.56478 5C8.72902 4.87513 8.87562 4.72853 9.00049 4.56429C9.12536 4.72853 9.27196 4.87513 9.4362 5C9.27196 5.12487 9.12536 5.27147 9.00049 5.43571C8.87562 5.27147 8.72902 5.12487 8.56478 5Z'
                            fill='#E3E5E8'
                          />
                          <path
                            fillRule='evenodd'
                            clipRule='evenodd'
                            d='M4.02336 14.9726L14.2305 4.76552C15.6112 3.3848 17.8498 3.3848 19.2305 4.76551C20.6112 6.14623 20.6112 8.3848 19.2305 9.76552L9.02336 19.9726C8.83583 20.1602 8.58147 20.2655 8.31626 20.2655H4.73047C4.17818 20.2655 3.73047 19.8178 3.73047 19.2655V15.6797C3.73047 15.4145 3.83583 15.1602 4.02336 14.9726ZM5.23047 18.7655V15.8868L15.2911 5.82618C16.0861 5.03125 17.3749 5.03125 18.1698 5.82617C18.9647 6.6211 18.9647 7.90993 18.1698 8.70486L8.10915 18.7655H5.23047Z'
                            fill='#E3E5E8'
                          />
                          <path
                            d='M15.4264 16.8883C14.8585 17.0984 14.8585 17.9016 15.4264 18.1117L16.2125 18.4026C16.391 18.4687 16.5318 18.6095 16.5979 18.788L16.8888 19.5741C17.0989 20.142 17.9021 20.142 18.1122 19.5741L18.4031 18.788C18.4692 18.6095 18.6099 18.4687 18.7885 18.4026L19.5746 18.1117C20.1425 17.9016 20.1425 17.0984 19.5746 16.8883L18.7885 16.5974C18.6099 16.5313 18.4692 16.3905 18.4031 16.212L18.1122 15.4259C17.9021 14.858 17.0989 14.858 16.8888 15.4259L16.5979 16.212C16.5318 16.3905 16.391 16.5313 16.2125 16.5974L15.4264 16.8883Z'
                            fill='#E3E5E8'
                          />
                        </svg>
                        Reuse
                      </button>
                    </>
                  ) : (
                    <>
                      <button className='flex w-[86px] flex-col items-center gap-2 rounded-[8px]  bg-[#353A41] px-0 py-2 text-base  bg-[#353A41]/90'
                        onClick={() => {
                          handleEdit?.(currentImage?.url)
                          onClose?.()
                        }}
                      >
                        <svg
                          xmlns='http://www.w3.org/2000/svg'
                          width='24'
                          height='24'
                          viewBox='0 0 24 24'
                          fill='none'
                        >
                          <path
                            fillRule='evenodd'
                            clipRule='evenodd'
                            d='M8.26641 2.51109C8.51857 1.82964 9.48241 1.82964 9.73457 2.51109L10.0836 3.45441C10.1629 3.66866 10.3318 3.83758 10.5461 3.91686L11.4894 4.26592C12.1709 4.51808 12.1709 5.48192 11.4894 5.73408L10.5461 6.08314C10.3318 6.16242 10.1629 6.33134 10.0836 6.54559L9.73457 7.48891C9.48241 8.17037 8.51857 8.17036 8.26641 7.48891L7.91735 6.54559C7.83807 6.33134 7.66915 6.16242 7.4549 6.08314L6.51158 5.73408C5.83012 5.48192 5.83012 4.51808 6.51158 4.26592L7.4549 3.91686C7.66915 3.83758 7.83807 3.66866 7.91735 3.45441L8.26641 2.51109ZM8.56478 5C8.72902 4.87513 8.87562 4.72853 9.00049 4.56429C9.12536 4.72853 9.27196 4.87513 9.4362 5C9.27196 5.12487 9.12536 5.27147 9.00049 5.43571C8.87562 5.27147 8.72902 5.12487 8.56478 5Z'
                            fill='#E3E5E8'
                          />
                          <path
                            fillRule='evenodd'
                            clipRule='evenodd'
                            d='M4.02336 14.9726L14.2305 4.76552C15.6112 3.3848 17.8498 3.3848 19.2305 4.76551C20.6112 6.14623 20.6112 8.3848 19.2305 9.76552L9.02336 19.9726C8.83583 20.1602 8.58147 20.2655 8.31626 20.2655H4.73047C4.17818 20.2655 3.73047 19.8178 3.73047 19.2655V15.6797C3.73047 15.4145 3.83583 15.1602 4.02336 14.9726ZM5.23047 18.7655V15.8868L15.2911 5.82618C16.0861 5.03125 17.3749 5.03125 18.1698 5.82617C18.9647 6.6211 18.9647 7.90993 18.1698 8.70486L8.10915 18.7655H5.23047Z'
                            fill='#E3E5E8'
                          />
                          <path
                            d='M15.4264 16.8883C14.8585 17.0984 14.8585 17.9016 15.4264 18.1117L16.2125 18.4026C16.391 18.4687 16.5318 18.6095 16.5979 18.788L16.8888 19.5741C17.0989 20.142 17.9021 20.142 18.1122 19.5741L18.4031 18.788C18.4692 18.6095 18.6099 18.4687 18.7885 18.4026L19.5746 18.1117C20.1425 17.9016 20.1425 17.0984 19.5746 16.8883L18.7885 16.5974C18.6099 16.5313 18.4692 16.3905 18.4031 16.212L18.1122 15.4259C17.9021 14.858 17.0989 14.858 16.8888 15.4259L16.5979 16.212C16.5318 16.3905 16.391 16.5313 16.2125 16.5974L15.4264 16.8883Z'
                            fill='#E3E5E8'
                          />
                        </svg>
                        Edit
                      </button>
                      <button
                        className='flex w-[86px] flex-col items-center gap-2 rounded-[8px] bg-[#353A41] bg-[#353A41]/90 px-0 py-2 text-base'
                        onClick={() =>
                          setIsSaveImageModalOpen(!isSaveImageModalOpen)
                        }
                      >
                        <svg
                          xmlns='http://www.w3.org/2000/svg'
                          width='24'
                          height='24'
                          viewBox='0 0 24 24'
                          fill='none'
                        >
                          <path
                            d='M9 6.25C8.58579 6.25 8.25 6.58579 8.25 7C8.25 7.41421 8.58579 7.75 9 7.75H15C15.4142 7.75 15.75 7.41421 15.75 7C15.75 6.58579 15.4142 6.25 15 6.25H9Z'
                            fill='#E3E5E8'
                          />
                          <path
                            fillRule='evenodd'
                            clipRule='evenodd'
                            d='M3.25 7C3.25 4.37665 5.37665 2.25 8 2.25H13.6659C14.9995 2.25 16.2716 2.81061 17.1715 3.79485L19.5056 6.3478C20.3061 7.22332 20.75 8.36667 20.75 9.55295V17C20.75 19.6234 18.6234 21.75 16 21.75H8C5.37665 21.75 3.25 19.6234 3.25 17V7ZM19.25 17C19.25 18.5368 18.1833 19.8245 16.75 20.163V18C16.75 16.4812 15.5188 15.25 14 15.25H10C8.48122 15.25 7.25 16.4812 7.25 18V20.163C5.81665 19.8245 4.75 18.5368 4.75 17V7C4.75 5.20507 6.20507 3.75 8 3.75H13.6659C14.5783 3.75 15.4488 4.13358 16.0645 4.807L18.3986 7.35995C18.9463 7.95899 19.25 8.74128 19.25 9.55295V17ZM8.75 18V20.25H15.25V18C15.25 17.3096 14.6904 16.75 14 16.75H10C9.30964 16.75 8.75 17.3096 8.75 18Z'
                            fill='#E3E5E8'
                          />
                        </svg>
                        Save
                      </button>
                      <button
                        className='flex w-[86px] flex-col items-center gap-2 rounded-[8px] bg-[#353A41] bg-[#353A41]/90 px-0 py-2 text-base'
                        onClick={handleDownload}
                      >
                        <svg
                          xmlns='http://www.w3.org/2000/svg'
                          width='24'
                          height='24'
                          viewBox='0 0 24 24'
                          fill='none'
                        >
                          <path
                            d='M12.75 3C12.75 2.58579 12.4142 2.25 12 2.25C11.5858 2.25 11.25 2.58579 11.25 3V11.1893L10.5303 10.4697C10.2374 10.1768 9.76256 10.1768 9.46967 10.4697C9.17678 10.7626 9.17678 11.2374 9.46967 11.5303L11.4697 13.5303C11.7626 13.8232 12.2374 13.8232 12.5303 13.5303L14.5303 11.5303C14.8232 11.2374 14.8232 10.7626 14.5303 10.4697C14.2374 10.1768 13.7626 10.1768 13.4697 10.4697L12.75 11.1893V3Z'
                            fill='#E3E5E8'
                          />
                          <path
                            d='M3.75 15C3.75 13.7574 4.75736 12.75 6 12.75C6.41421 12.75 6.75 12.4142 6.75 12C6.75 11.5858 6.41421 11.25 6 11.25C3.92893 11.25 2.25 12.9289 2.25 15V17C2.25 19.6234 4.37665 21.75 7 21.75H17C19.6234 21.75 21.75 19.6234 21.75 17V15C21.75 12.9289 20.0711 11.25 18 11.25C17.5858 11.25 17.25 11.5858 17.25 12C17.25 12.4142 17.5858 12.75 18 12.75C19.2426 12.75 20.25 13.7574 20.25 15V17C20.25 18.7949 18.7949 20.25 17 20.25H7C5.20507 20.25 3.75 18.7949 3.75 17V15Z'
                            fill='#E3E5E8'
                          />
                        </svg>
                        Download
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )
      }
      {
        isSaveImageModalOpen && (
          <div className='absolute bottom-[0px] right-[400px] w-[323px] rounded-[8px] bg-[#2D3239] p-4 shadow-lg'>
            <SaveImagePopUp
              selectedFile={currentImage?.url || null}
              assetFolders={assetFolders}
              isAssetFilesLoading={isAssetFilesLoading}
              handleCreateFolder={handleCreateFolder}
              onUpload={handleUpload}
              onClose={() => setIsSaveImageModalOpen(false)}
            />
          </div>
        )
      }
    </div >
  )
}
