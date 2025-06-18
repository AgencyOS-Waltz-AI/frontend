'use client'

import React from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'
import expandScreenSvg from '@/public/images/expandScreen.svg'

interface MobileLandingOverlayProps {
  isOpen: boolean
  onClose: () => void
  subaccountId?: string
  landingId?: string
}

export default function MobileLandingOverlay({
  isOpen,
  onClose,
  subaccountId,
  landingId
}: MobileLandingOverlayProps) {
  const router = useRouter()

  if (!isOpen) {
    return null
  }

  const handleGoToWebPages = () => {
    if (subaccountId && landingId) {
      router.push(`/subaccount/${subaccountId}/landings/${landingId}/landings`)
    }
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-auto"
      style={{ backgroundColor: 'rgba(26, 28, 32, 0.80)' }}
      onClick={onClose}
    >
      <div
        className="mx-0 max-w-sm w-full relative z-[101]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-6">
          <div className="flex flex-col items-center text-center">
            <div className="relative w-[53px] h-[41px]">
              <Image
                src={expandScreenSvg}
                alt="Expand screen"
                fill
                className="[&_path]:fill-primary-500"
                priority
              />
            </div>
            
            <p className="mt-4 text-regular-normal  text-white">
              Landing Page creation is not supported on mobile devices. Please use a desktop or tablet device.
            </p>
            
            <Button
              variant="orange"
              size="orange"
              className="mt-4 bg-primary-500 text-white hover:bg-primary-400"
              onClick={handleGoToWebPages}
            >
              <span className="text-sm font-semibold leading-6 capitalize">
                Go to Web Pages
              </span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
} 