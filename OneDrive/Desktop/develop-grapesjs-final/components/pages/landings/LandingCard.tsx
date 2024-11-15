'use client'

import Image from 'next/image'
import { Ellipsis } from 'lucide-react'
import { formatDate } from '@/utils/formatDate'
import { useState } from 'react'
import LandingPageDropdown from './LandingPageDropdown'
import { useRouter } from 'next/navigation'

interface ILandingCardProps {
  title: string
  updateDate: Date
  imageUrl: string
  subaccountId: string
  landingId: string
  landingPageId: string
}

export default function LandingCard({
  title,
  updateDate,
  imageUrl,
  subaccountId,
  landingId,
  landingPageId
}: ILandingCardProps) {
  const [idDropdownOpen, setDropdownOpen] = useState<boolean>(false)
  const router = useRouter()

  const toggleDropdown = () => {
    setDropdownOpen(!idDropdownOpen)
  }

  const handleViewLanding = () => {
    // Construct the dynamic route and navigate to it
    router.push(
      `/subaccount/${subaccountId}/landings/${landingId}/builder/${landingPageId}`
    )
  }

  return (
    <div className='w-[240px]'>
      <div className='relative mb-4 h-[120px] w-[240px]'>
        <Image src={imageUrl} alt={title} fill className='object-cover' />
      </div>
      <div className='relative mb-1 flex justify-between'>
        <div className='font-semibold'>{title}</div>
        <button onClick={toggleDropdown}>
          <Ellipsis />
        </button>
        {idDropdownOpen && <LandingPageDropdown />}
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
