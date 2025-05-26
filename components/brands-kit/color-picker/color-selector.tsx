"use client"

import { useState, useEffect } from "react"
import { ColorPicker } from "./color-picker"
import { ColorCircle } from "./color-circle"
import { Plus } from "lucide-react"

type ColorType = "primary" | "secondary"

interface ColorSelectorProps {
  initialColors?: {
    primary?: string[];
    secondary?: string[];
  } | null;
}

export function ColorSelector({ initialColors }: ColorSelectorProps) {
  const [primaryColors, setPrimaryColors] = useState<string[]>([])
  const [secondaryColors, setSecondaryColors] = useState<string[]>([])
  const [isPickerOpen, setIsPickerOpen] = useState(false)
  const [activeColorType, setActiveColorType] = useState<ColorType>("primary")

  // Initialize with data from props if available
  useEffect(() => {
    if (initialColors) {
      if (initialColors.primary && Array.isArray(initialColors.primary)) {
        setPrimaryColors(initialColors.primary)
      }
      if (initialColors.secondary && Array.isArray(initialColors.secondary)) {
        setSecondaryColors(initialColors.secondary)
      }
    }
  }, [initialColors])

  const handleAddColor = (colorType: ColorType) => {
    if (
      (colorType === "primary" && primaryColors.length >= 5) ||
      (colorType === "secondary" && secondaryColors.length >= 5)
    ) {
      return
    }

    setActiveColorType(colorType)
    setIsPickerOpen(true)
  }

  const handleColorSelect = (color: string) => {
    if (activeColorType === "primary") {
      setPrimaryColors([...primaryColors, color])
    } else {
      setSecondaryColors([...secondaryColors, color])
    }
    setIsPickerOpen(false)
  }

  const handleRemoveColor = (colorType: ColorType, index: number) => {
    if (colorType === "primary") {
      setPrimaryColors(primaryColors.filter((_, i) => i !== index))
    } else {
      setSecondaryColors(secondaryColors.filter((_, i) => i !== index))
    }
  }

  return (
    <div >
      <div className="border rounded-lg overflow-hidden">
        <div className="p-4 border-b">
          <h1 className="text-lg font-semibold">Colors</h1>
        </div>

        <div className="p-6 border-b">
          <h2 className="text-lg font-bold mb-2">Primary Colors</h2>
          <p className="text-gray-600 mb-4 text-[14px]">
            Select up to 5 colors that will always be available for you to select when you are working on your pages.
          </p>

          <div className="flex flex-wrap gap-4 items-center">
            {primaryColors.map((color, index) => (
              <ColorCircle
                key={`primary-${index}`}
                color={color}
                onRemove={() => handleRemoveColor("primary", index)}
              />
            ))}

            <div className="flex flex-col items-center mt-4">
              <button
                onClick={() => handleAddColor("primary")}
                className={`w-12 h-12 rounded-[28px] border border-dashed border-gray-300 flex items-center justify-center transition-colors ${primaryColors.length >= 5 ? "opacity-50 cursor-not-allowed" : "hover:border-gray-400"}`}
                aria-label="Add primary color"
                disabled={primaryColors.length >= 5}
                tabIndex={primaryColors.length >= 5 ? -1 : 0}
              >
                <Plus className="w-6 h-6 text-gray-500" />
              </button>
              <span className={`text-xs mt-1 ${primaryColors.length >= 5 ? "text-gray-400" : "text-gray-600"}`}>Add New</span>
            </div>
          </div>
        </div>

        <div className="p-6">
          <h2 className="text-lg font-bold mb-2">Secondary Colors</h2>
          <p className="text-gray-600 mb-4 text-[14px]">
            Select up to 5 colors that will always be available for you to select when you are working on your pages.
          </p>

          <div className="flex flex-wrap gap-4 items-center">
            {secondaryColors.map((color, index) => (
              <ColorCircle
                key={`secondary-${index}`}
                color={color}
                onRemove={() => handleRemoveColor("secondary", index)}
              />
            ))}

            <div className="flex flex-col items-center mt-4">
              <button
                onClick={() => handleAddColor("secondary")}
                className={`w-12 h-12 rounded-[28px] border border-dashed border-gray-300 flex items-center justify-center transition-colors ${secondaryColors.length >= 5 ? "opacity-50 cursor-not-allowed" : "hover:border-gray-400"}`}
                aria-label="Add secondary color"
                disabled={secondaryColors.length >= 5}
                tabIndex={secondaryColors.length >= 5 ? -1 : 0}
              >
                <Plus className="w-6 h-6 text-gray-500" />
              </button>
              <span className={`text-xs mt-1 ${secondaryColors.length >= 5 ? "text-gray-400" : "text-gray-600"}`}>Add New</span>
            </div>
          </div>
        </div>
      </div>

      {isPickerOpen && <ColorPicker onSelect={handleColorSelect} onCancel={() => setIsPickerOpen(false)} />}
    </div>
  )
}