"use client"

import { useEffect, useState, useRef } from "react"
import FeatureScrollingcards from "./FeatureScrollingcards"

export default function WaltzAISection() {
  const [activeImage, setActiveImage] = useState(0)
  const section1Ref = useRef<HTMLDivElement>(null)
  const section2Ref = useRef<HTMLDivElement>(null)
  const section3Ref = useRef<HTMLDivElement>(null)

  // Custom intersection observer implementation
  useEffect(() => {
    const options = {
      root: null,
      rootMargin: "0px",
      threshold: 0.5,
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return

        if (entry.target === section1Ref.current) {
          setActiveImage(0)
        } else if (entry.target === section2Ref.current) {
          setActiveImage(1)
        } else if (entry.target === section3Ref.current) {
          setActiveImage(2)
        }
      })
    }, options)

    if (section1Ref.current) observer.observe(section1Ref.current)
    if (section2Ref.current) observer.observe(section2Ref.current)
    if (section3Ref.current) observer.observe(section3Ref.current)

    return () => {
      if (section1Ref.current) observer.unobserve(section1Ref.current)
      if (section2Ref.current) observer.unobserve(section2Ref.current)
      if (section3Ref.current) observer.unobserve(section3Ref.current)
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#000213]">
      <div className="grid grid-cols-12 min-h-screen">
        {/* Left column with scrolling headings - takes 6 columns */}
        <div className="col-span-6 py-20 px-8">
          {/* First heading */}
          <div ref={section1Ref} className="min-h-screen flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Waltz AI Ecosystem</h2>
            <p className="text-gray-400 text-lg">
              Connects your data, learns fast, and delivers results. Smarter insights. Bigger growth.
            </p>
          </div>

          {/* Second heading */}
          <div ref={section2Ref} className="min-h-screen flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Harnessing big data</h2>
            <p className="text-gray-400 text-lg">From niche markets to respond faster to customer behavior.</p>
          </div>

          {/* Third heading */}
          <div ref={section3Ref} className="min-h-screen flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Waltz AI makes every module smarter</h2>
            <p className="text-gray-400 text-lg">Gathering richer, more precise data than standard platforms.</p>
          </div>
        </div>

        {/* Right column with sticky card - takes 6 columns */}
        <div className="col-span-6 relative">
          <div className="sticky top-0 h-screen flex items-center justify-center">
            <FeatureScrollingcards activeImage={activeImage} />
          </div>
        </div>
      </div>
    </div>
  )
}