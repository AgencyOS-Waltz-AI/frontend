"use client"

import { XCircle } from "lucide-react"

type Props = {
  onSkip: () => void
  label?: string
}

const SkipRepoSelection = ({ onSkip, label = "Continue without selecting" }: Props) => {
  return (
    <div className="cursor-pointer transition-all duration-300 transform hover:scale-105 flex-1" onClick={onSkip}>
      <div className="relative flex flex-col h-28 w-full max-w-sm rounded-lg overflow-hidden border border-dashed border-gray-300 hover:border-gray-400">
        <div className="flex flex-col items-center justify-center h-full bg-gray-50 p-4">
          <XCircle className="h-6 w-6 text-gray-400 mb-2" />
          <p className="text-xs text-gray-600 text-center">{label}</p>
        </div>
      </div>
    </div>
  )
}

export default SkipRepoSelection
