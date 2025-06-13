"use client"

import { useState, useEffect } from "react"
import { Check, Palette } from "lucide-react"
import { Repo } from "../types"

type Props = {
  repo: Repo
  onSelect: (repo: Repo) => void
  isSelected?: boolean
  colors?: string[] // Array of color codes passed as props
}

// Function to generate a darker version of a color for text
const generateDarkerColor = (color: string) => {
  if (!color) return "#333333"

  try {
    const rgb = color.match(/\d+/g)
    if (!rgb || rgb.length < 3) return "#333333"

    const r = Math.max(Number.parseInt(rgb[0]) - 140, 0)
    const g = Math.max(Number.parseInt(rgb[1]) - 140, 0)
    const b = Math.max(Number.parseInt(rgb[2]) - 140, 0)
    return `rgb(${r}, ${g}, ${b})`
  } catch (error) {
    return "#333333"
  }
}

const RepositorySelect = ({ repo, onSelect, isSelected = false, colors }: Props) => {
  const hasColors = colors && colors.length > 0

  return (
    <div
      className="cursor-pointer transition-all duration-300 transform hover:scale-105 w-full"
      onClick={() => onSelect(repo)}
    >
      <div
        className={`
        relative flex flex-col h-28 w-full max-w-sm rounded-xl overflow-hidden shadow-md
        ${isSelected ? "ring-2 ring-blue-500 shadow-lg" : "hover:shadow-lg"}
      `}
      >
        {/* Top colorful section */}
        {hasColors ? (
          <div className="flex h-28 w-full">
            {colors.map((color, index) => (
              <div key={index} className="flex-1 h-full" style={{ backgroundColor: color }} />
            ))}
          </div>
        ) : (
          <div className="flex h-32 w-full items-center justify-center bg-gray-100">
            <div className="text-center text-gray-400 flex flex-col items-center">
              <Palette className="h-6 w-6 mb-1" />
              <span className="text-xs">Add info to repo</span>
            </div>
          </div>
        )}

        {/* Bottom content section */}
        <div className="flex items-center px-4 py-3 bg-white flex-1">
          <h3 className="font-medium text-gray-800 truncate flex-1">{repo.name}</h3>

          {isSelected && (
            <div className="bg-blue-500 rounded-full p-1">
              <Check className="h-4 w-4 text-white" />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default RepositorySelect
