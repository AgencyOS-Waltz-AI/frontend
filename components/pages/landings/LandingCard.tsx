'use client'

import * as React from 'react'
import Image from 'next/image'
import { Ellipsis } from 'lucide-react'
import { formatDate } from '@/utils/formatDate'
import { useRouter } from 'next/navigation'
import CustomMenu from '@/components/ui/menu-bar/CustomMenu'
import { dialogInfo, menuOptions } from '@/utils/constants'
import landingCardPlaceholder from '@/public/images/landingCardPlaceholder.png'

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
  // const [idDropdownOpen, setDropdownOpen] = useState<boolean>(false)
  const router = useRouter()

  // const toggleDropdown = () => {
  //   setDropdownOpen(!idDropdownOpen)
  // }

  const handleViewLanding = () => {
    // Construct the dynamic route and navigate to it
    router.push(
      `/subaccount/${subaccountId}/landings/${landingId}/builder/${landingPageId}`
    )
  }

  return (
    <div className='w-[191px]'>
      <div className='relative mb-4 h-[120px] w-full overflow-hidden rounded-lg'>
        {imageUrl ? (
          //   <Image src={imageUrl} alt={title} fill className='object-cover' />
          // ) : (
          //   <Image
          //     src={landingCardPlaceholder.src}
          //     alt={title}
          //     fill
          //     className='object-cover'
          //   />
          <Image
            src={imageUrl}
            alt={title}
            fill
            sizes='191px'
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
            sizes='191px'
            className='object-cover object-center'
            style={{
              width: '100%',
              height: '100%'
            }}
          />
        )}
      </div>
      <div className='relative mb-1 flex justify-between'>
        <div className='font-semibold'>{title}</div>
        {/* {idDropdownOpen && <LandingPageDropdown />} */}
        <CustomMenu
          TriggerIcon={Ellipsis}
          menuOptions={menuOptions.map(option => {
            return {
              ...option,
              action: () => {
                if (option.label === 'Edit') {
                  router.push(
                    `/subaccount/${subaccountId}/landings/${landingId}/builder/${landingPageId}`
                  )
                } else
                  openDialog({
                    type: option.label,
                    landingPageId
                  })
              }
            }
          })}
          onOpenHandle={() => handleSelectedDropDown(landingPageId)}
          open={Boolean(selectedDropDownId === landingPageId)}
        />
      </div>
      <div className='text-sm text-ui-gray'>
        Last updated: {formatDate(updateDate)}
      </div>
      {/* <a href='#' className='mt-2 block text-sm font-semibold text-ui-blue'>
        View Landing
      </a> */}
      <button
        onClick={handleViewLanding}
        className='mt-2 block text-sm font-semibold text-ui-blue'
      >
        View Landing
      </button>
    </div>
  )
}
