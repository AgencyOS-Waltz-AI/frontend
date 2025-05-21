'use client'

import React, { useEffect, useRef } from 'react'

const ScrollingBanner = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current || !contentRef.current) return

    const scrollWidth = contentRef.current.scrollWidth
    const viewportWidth = containerRef.current.offsetWidth
    const totalWidth = scrollWidth + viewportWidth

    // Keyframes animation for smooth scrolling
    const animation = containerRef.current.animate(
      [
        { transform: 'translateX(0)' },
        { transform: `translateX(-${scrollWidth}px)` }
      ],
      {
        duration: 50000, // 20 seconds for one full scroll
        iterations: Infinity,
        easing: 'linear'
      }
    )

    return () => {
      animation.cancel()
    }
  }, [])

  return (
    <div className="bg-[#0D0F1F] text-white py-4 overflow-hidden">
      <div ref={containerRef} className="whitespace-nowrap">
        <div ref={contentRef} className="inline-block">
          {Array(5).fill(0).map((_, i) => (
            <span key={i} className="px-4 text-lg md:text-xl">• START ELEVATE YOUR SALES AND BUSINESS WITH WALTZ AI • SIGN UP NOW AS EARLY ADAPTOR</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ScrollingBanner