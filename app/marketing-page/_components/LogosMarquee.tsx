"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

interface Logo {
  id: string
  name: string
  image: string
  width: number
}

const logos: Logo[] = [
  {
    id: "wsj",
    name: "Wall Street Journal",
    image: "/images/the-wall-street.svg",
    width: 280,
  },
  {
    id: "forbes",
    name: "Forbes",
    image: "/images/forbes.svg",
    width: 200,
  },
  {
    id: "yahoo",
    name: "Yahoo!",
    image: "/images/yahoo.svg",
    width: 180,
  },
  {
    id: "cnn",
    name: "CNN",
    image: "/images/cnn.svg",
    width: 120,
  },
  {
    id: "bloomberg",
    name: "Bloomberg",
    image: "/images/bloomberg.svg",
    width: 260,
  },
]

export default function LogoMarquee() {
  const containerRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const animate = () => {
      if (innerRef.current && containerRef.current) {
        // Get the current scroll position
        const currentScrollPos = innerRef.current.scrollLeft
        // Calculate the total width of the content
        const totalWidth = innerRef.current.scrollWidth / 2

        // If we've scrolled to the end of the first set, jump back to the start without animation
        if (currentScrollPos >= totalWidth) {
          innerRef.current.scrollLeft = 0
        } else {
          // Otherwise, continue scrolling
          innerRef.current.scrollLeft += 1
        }
      }

      requestAnimationFrame(animate)
    }

    const animationId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animationId)
    }
  }, [])

  // Create a duplicate set of logos for seamless looping
  const allLogos = [...logos, ...logos]

  return (
    <section className="max-w-6xl mx-auto py-16 overflow-hidden relative">
      {/* Gradient overlay for left side */}
      <div className="absolute left-0 top-0 w-1/4 h-full bg-gradient-to-r from-[#050510] to-transparent z-10"></div>

      {/* Gradient overlay for right side */}
      <div className="absolute right-0 top-0 w-1/4 h-full bg-gradient-to-l from-[#050510] to-transparent z-10"></div>

      <div ref={containerRef} className="relative max-w-full mx-auto">
        <div
          ref={innerRef}
          className="flex items-center space-x-16 overflow-x-hidden whitespace-nowrap"
          style={{ scrollBehavior: "auto" }}
        >
          {allLogos.map((logo, index) => (
            <div key={`${logo.id}-${index}`} className="flex-shrink-0">
              <Image
                src={logo.image || "/placeholder.svg"}
                alt={logo.name}
                width={logo.width}
                height={60}
                className="object-contain h-12 md:h-16"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}