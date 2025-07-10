'use client'

import * as React from 'react'
import Image from 'next/image'
import { Ellipsis, PencilLine } from 'lucide-react'
import { formatDate } from '@/utils/formatDate'
import { useRouter } from 'next/navigation'
import CustomMenu from '@/components/ui/menu-bar/CustomMenu'
import { dialogInfo, menuOptions } from '@/utils/constants'
import landingCardPlaceholder from '@/public/images/landingCardPlaceholder.png'
import Button from '@/components/ui/Button'
import { useIsMobile } from '@/hooks/use-mobile'
import MobileLandingOverlay from '@/components/shared/MobileLandingOverlay'

interface ILandingCardProps {
  title: string
  updateDate: Date
  imageUrl: string | null
  subaccountId: string
  landingId: string
  landingPageId: string
  selectedDropDownId: string | null
  handleSelectedDropDown: (id: string | null) => void
  openDialog: (type: dialogInfo) => void
}

export default function LandingCard({
  title,
  updateDate,
  imageUrl,
  subaccountId,
  landingId,
  landingPageId,
  handleSelectedDropDown,
  openDialog,
  selectedDropDownId
}: ILandingCardProps) {
  const router = useRouter()
  const [isHovered, setIsHovered] = React.useState(false)
  const isMobile = useIsMobile()
  const [showMobileOverlay, setShowMobileOverlay] = React.useState(false)

  const handleViewLanding = () => {
    // console.log('jsbsfbhdfbhfb', subaccountId, landingId, landingPageId)
    router.push(
      `/subaccount/${subaccountId}/landings/${landingId}/builder/${landingPageId}`
    )
  }

  const handleEditClick = () => {
    // Check if we're on mobile using either the hook or immediate window check
    const isCurrentlyMobile =
      isMobile || (typeof window !== 'undefined' && window.innerWidth < 768)

    if (isCurrentlyMobile) {
      setShowMobileOverlay(true)
    } else {
      router.push(
        `/subaccount/${subaccountId}/landings/${landingId}/builder/${landingPageId}`
      )
    }
  }

  const handleImageClick = () => {
    const isCurrentlyMobile =
      isMobile || (typeof window !== 'undefined' && window.innerWidth < 768)
    if (isCurrentlyMobile) {
      handleEditClick()
    }
  }

  return (
    <>
      {/* <div className='w-[191px]'> // Use w-full for more responsive design */}
      <div className='w-full'>
        <div
          className='relative mb-4 h-[180px] w-full cursor-pointer overflow-hidden rounded-lg'
          onMouseEnter={() => !isMobile && setIsHovered(true)}
          onMouseLeave={() => !isMobile && setIsHovered(false)}
          onClick={handleImageClick}
        >
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={title}
              fill
              sizes='(max-width: 640px) 250px, (max-width: 768px) 300px, (max-width: 1024px) 320px, 340px'
              className='object-cover object-center'
              style={{
                width: '100%',
                height: '100%'
              }}
            />
          ) : (
            <Image
              src={landingCardPlaceholder.src}
              alt={title}
              fill
              sizes='(max-width: 640px) 250px, (max-width: 768px) 300px, (max-width: 1024px) 320px, 340px'
              className='object-cover object-center'
              style={{
                width: '100%',
                height: '100%'
              }}
            />
          )}
          {isHovered && !isMobile && (
            <div className='absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 transition-opacity duration-200'>
              <div className='flex w-full px-2'>
                <Button
                  variant={'cta'}
                  size={'cta'}
                  className='flex w-full flex-grow items-center justify-center gap-2 bg-orange-500 px-4 py-3 text-white duration-100 ease-in-out hover:bg-orange-600 hover:text-white'
                  onClick={e => {
                    e.stopPropagation()
                    handleEditClick()
                  }}
                >
                  Edit
                  <PencilLine />
                </Button>
              </div>
            </div>
          )}
        </div>
        <div className='relative mb-1 flex justify-between'>
          <div
            className='h-11 truncate text-balance font-semibold'
            title={title}
          >
            {title.length > 25 ? `${title.substring(0, 25)}...` : title}
          </div>
          <CustomMenu
            TriggerIcon={Ellipsis}
            menuOptions={menuOptions.map(option => {
              return {
                ...option,
                action: () => {
                  if (option.label === 'Edit') {
                    handleEditClick()
                  } else {
                    openDialog({
                      type: option.label,
                      landingPageId
                    })
                  }
                }
              }
            })}
            onOpenHandle={() => handleSelectedDropDown(landingPageId)}
            open={Boolean(selectedDropDownId === landingPageId)}
          />
        </div>
        <div className='text-sm text-ui-gray'>
          Last updated: {updateDate ? formatDate(new Date(updateDate)) : '-'}
        </div>
        <button
          onClick={handleViewLanding}
          className='mt-2 block text-left text-sm font-semibold text-orange-500'
        >
          View Web Page
        </button>
      </div>

      <MobileLandingOverlay
        isOpen={showMobileOverlay}
        onClose={() => setShowMobileOverlay(false)}
        subaccountId={subaccountId}
        landingId={landingId}
      />
    </>
  )
}
