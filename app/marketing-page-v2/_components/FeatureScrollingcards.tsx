"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

interface FeatureCardProps {
  activeImage?: number
}

export default function FeatureScrollingCards({ activeImage }: FeatureCardProps) {
  const [currentImage, setCurrentImage] = useState(activeImage)
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    if (activeImage !== currentImage) {
      setIsTransitioning(true)
      const timer = setTimeout(() => {
        setCurrentImage(activeImage)
        setIsTransitioning(false)
      }, 300)

      return () => clearTimeout(timer)
    }
  }, [activeImage, currentImage])

  return (
    <div className="w-full max-w-[500px] aspect-square bg-[#0D0F1F] rounded-3xl p-4 sm:p-6 md:p-8 flex items-center justify-center shadow-lg mx-auto">
      <div
        className={`w-full h-full flex items-center justify-center transition-opacity duration-300 ${
          isTransitioning ? "opacity-0" : "opacity-100"
        }`}
      >
        {currentImage === 0 && (
          <div className="w-full h-full relative">
            <Image src="/images/button-group.png" alt="" fill className="object-contain rounded-2xl" />
          </div>
        )}

        {currentImage === 1 && (
          <div className="w-full h-full relative">
            <Image src="/images/generate-btn.png" alt="" fill className="object-contain rounded-2xl" />
          </div>
        )}

        {currentImage === 2 && (
          <div className="w-full h-full relative">
            <Image src="/images/numbers-group.png" alt="" fill className="object-contain rounded-2xl" />
          </div>
        )}
      </div>
    </div>
  )
}
