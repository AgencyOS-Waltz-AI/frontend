"use client"

import type React from "react"
import { useRef } from "react"
import { useIntersectionObserver } from "../hooks/useIntersectionObserver"

interface AnimatedTextLineProps {
  children: React.ReactNode
  initiallyVisible?: boolean
  className?: string
}

export default function AnimatedTextLine({
  children,
  initiallyVisible = false,
  className = "",
}: AnimatedTextLineProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const entry = useIntersectionObserver({ ref })

  // Calculate opacity based on intersection ratio
  const opacity = entry?.intersectionRatio
    ? 0.4 + entry.intersectionRatio * 0.6
    : initiallyVisible
    ? 1
    : 0.4

  return (
    <p
      ref={ref}
      className={`font-bold text-white transition-opacity duration-1000
        text-[24px] leading-[32px]
        md:text-[32px] md:leading-[40px]
        lg:text-[40px] lg:leading-[48px]
        ${className}`}
      style={{ opacity }}
    >
      {children}
    </p>
  )
}