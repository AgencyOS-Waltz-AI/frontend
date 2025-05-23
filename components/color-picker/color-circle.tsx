"use client"

import { X } from "lucide-react"
import { useState } from "react"

interface ColorCircleProps {
  color: string
  onRemove: () => void
  disabled?: boolean
}

export function ColorCircle({ color, onRemove, disabled }: ColorCircleProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div className={`flex flex-col items-center gap-1 ${disabled ? "opacity-50" : ""}`}>
      <div
        className={`relative w-12 h-12 rounded-[28px] border border-gray-200 px-6 py-3 flex items-center mt-4 justify-center`}
        style={{ backgroundColor: color }}
        onMouseEnter={() => !disabled && setIsHovered(true)}
        onMouseLeave={() => !disabled && setIsHovered(false)}
      >
        {!disabled && isHovered && (
          <button
            onClick={(e) => {
              e.stopPropagation()
              onRemove()
            }}
            className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100"
            aria-label="Remove color"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
      <span className="text-xs text-gray-600">{color.toUpperCase()}</span>
    </div>
  )
}
