'use client'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import ImageModal from './ImageModal'
import { useRouter } from 'next/navigation'
// import { generateImage } from '../../crm/builder/chatbox/utils/api'
import { getAgencyUserData } from '../../agency/(auth)/helper'
import type { ImageGallery, User } from '../lib/types'
import { MainLoader } from '@/components/ui/loading_'
import { useIsMobile } from '@/hooks/use-mobile'
interface ImageItem {
  id: string
  url: string
  title: string
  category: string
  prompt?: string
  quality?: 'super' | 'ultra'
  aspect_ratio?: string
  metadata?: {
    prompt: string
    quality: 'super' | 'ultra'
    aspect_ratio: string
    num_outputs: number
    output_quality: number
    num_inference_steps: number
  }
}

interface ImageGalleryProps {
  images?: ImageGallery[]
  onImageGenerated?: (newImage: { url: string }) => void
  isLoading: boolean
}
export default function ImageGallery({
  images,
  onImageGenerated,
  isLoading
}: ImageGalleryProps) {
  const isMobile = useIsMobile()
  const [selectedImage, setSelectedImage] = useState<ImageItem | null>(null)
  const [galleryImages, setGalleryImages] = useState<ImageItem[]>([])
  const router = useRouter()
  // const [imageLoadingStates, setImageLoadingStates] = useState<{ [key: string]: boolean }>({})
  const [currentUser, setCurrentUser] = useState<User | null>(null)

  useEffect(() => {

    const mapImages = images?.map((item) => {
      return {
        id: item.assetId,
        url: item.url,
        title: item.imageName || '',
        category: item.imageCategory,
        prompt: item.prompt || undefined,
        aspect_ratio: item.aspectRatio || undefined,
        quality: parseInt(item?.imageQuality || '0') > 99 ? "ultra" as const : "super" as const
      }
    });
    setGalleryImages(mapImages || []);
  }, [images])

  useEffect(() => {
    const getUser = async () => {
      const response = await getAgencyUserData()
      if (response) {
        setCurrentUser({
          id: response?.userId,
          Agency: {
            id: response.agencyId,
            AgencyUser: [{
              id: response.id,
              userId: response.userId,
              agencyId: response.agencyId,
              roleName: response.roleName
            }]
          }
        })
      }
    }
    getUser()
  }, [])

  const handleDownloadImage = async (imageUrl: string) => {
    try {
      const response = await fetch(imageUrl)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `generated-image-${Date.now()}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Error downloading image:', error)
    }
  }

  const handleEditImage = (imageUrl: string) => {
    const agencyUserId = currentUser?.Agency?.AgencyUser?.[0]?.id || ''
    router.push(
      `/ai-design-center/generate-image?imageUrl=${encodeURIComponent(imageUrl)}&agencyUserId=${agencyUserId}`
    )
  }

  const handleImageDelete = (imageUrl: string) => {
    setGalleryImages(prev => prev.filter(img => img.url !== imageUrl))
    setSelectedImage(null)
  }

  return (
    <>
      {isLoading && (
        <div className='flex w-full h-[260px] items-center justify-center py-8'>
        <MainLoader />
        </div>
      )}
      {!isLoading && galleryImages.length <= 0 && (
        <div className='flex w-full h-[260px] items-center justify-center py-8'>
          <p>Images not found</p>
        </div>
      )}
      {!isLoading && galleryImages.length > 0 && (
        <div className={`grid grid-cols-1 xm:grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ${isMobile ? 'gap-[22px]' : 'gap-6'}`}>
          {galleryImages.map((image) => (
            <div key={image.id} className="w-full">
              <div
                className="group relative aspect-square cursor-pointer overflow-hidden rounded-lg bg-[#FBFBFB]"
                onClick={() => setSelectedImage(image)}
              >
                <Image
                  src={image?.url}
                  alt={image?.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />

                {/* Icons overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent transition-opacity">
                  <div className="flex justify-between items-center">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDownloadImage(image.url);
                      }}
                      className="p-2 text-white hover:text-gray-200"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M8.5 2C8.5 1.72386 8.27614 1.5 8 1.5C7.72386 1.5 7.5 1.72386 7.5 2V7.45956L7.02022 6.97978C6.82496 6.78452 6.50838 6.78452 6.31311 6.97978C6.11785 7.17504 6.11785 7.49162 6.31311 7.68689L7.64645 9.02022C7.84171 9.21548 8.15829 9.21548 8.35355 9.02022L9.68689 7.68689C9.88215 7.49162 9.88215 7.17504 9.68689 6.97978C9.49162 6.78452 9.17504 6.78452 8.97978 6.97978L8.5 7.45956V2Z" fill="currentColor" />
                        <path d="M2.5 10C2.5 9.17157 3.17157 8.5 4 8.5C4.27614 8.5 4.5 8.27614 4.5 8C4.5 7.72386 4.27614 7.5 4 7.5C2.61929 7.5 1.5 8.61929 1.5 10V11.3333C1.5 13.0822 2.91777 14.5 4.66667 14.5H11.3333C13.0822 14.5 14.5 13.0822 14.5 11.3333V10C14.5 8.61929 13.3807 7.5 12 7.5C11.7239 7.5 11.5 7.72386 11.5 8C11.5 8.27614 11.7239 8.5 12 8.5C12.8284 8.5 13.5 9.17157 13.5 10V11.3333C13.5 12.53 12.53 13.5 11.3333 13.5H4.66667C3.47005 13.5 2.5 12.53 2.5 11.3333V10Z" fill="currentColor" />
                      </svg>
                    </button>
                    <div className="flex gap-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEditImage(image.url);
                        }}
                        className="p-2 text-white hover:text-gray-200"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path fillRule="evenodd" clipRule="evenodd" d="M2.19526 10.4717L9 3.66692C9.92047 2.74644 11.4129 2.74644 12.3333 3.66692C13.2538 4.58739 13.2538 6.07978 12.3333 7.00025L5.5286 13.805C5.40357 13.93 5.234 14.0003 5.05719 14.0003H2.66667C2.29848 14.0003 2 13.7018 2 13.3336V10.9431C2 10.7663 2.07024 10.5967 2.19526 10.4717ZM3 13.0003V11.0811L9.70711 4.37403C10.2371 3.84407 11.0963 3.84407 11.6262 4.37403C12.1562 4.90398 12.1562 5.7632 11.6262 6.29315L4.91912 13.0003H3Z" fill="currentColor" />
                          <path d="M8 12.8336C7.72386 12.8336 7.5 13.0574 7.5 13.3336C7.5 13.6097 7.72386 13.8336 8 13.8336H12.6667C12.9428 13.8336 13.1667 13.6097 13.1667 13.3336C13.1667 13.0574 12.9428 12.8336 12.6667 12.8336H8Z" fill="currentColor" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <ImageModal
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
        onImageGenerated={onImageGenerated}
        onImageDelete={handleImageDelete}
      />
    </>
  )
}