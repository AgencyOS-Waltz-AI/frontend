"use client"

import type { BrandVoice } from "./brand-voice-container"
import Button from "@/components/ui/Button"
import { Pencil, Trash2, Wand2 } from "lucide-react"

interface BrandVoiceListProps {
  voices: BrandVoice[]
  onEdit: (voice: BrandVoice) => void
  onDelete: (id: string) => void
}

export default function BrandVoiceList({ voices, onEdit, onDelete }: BrandVoiceListProps) {
  return (
    <div className="space-y-4 w-full max-w-[640px] px-2 sm:px-0 mx-0">
      {voices.map((voice) => (
        <div key={voice.id} className="space-y-4">
          <div
            className="flex items-center justify-between"
            style={{
              width: "100%",
              maxWidth: "312px",
              height: "48px",
              borderRadius: "8px",
              border: "1px solid #D3D6DA",
              padding: "10px",
              gap: "10px",
              background: "#fff"
            }}
          >
            <span className="font-normal text-[16px] truncate">{voice.title}</span>
            <div className="flex gap-[10px]">
              <Button variant="ghost" size="icon" onClick={() => onEdit(voice)} className="h-8 w-8">
                <Pencil className="h-4 w-4" />
                <span className="sr-only">Edit</span>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(voice.id)}
                className="h-8 w-8 text-red-500 hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" />
                <span className="sr-only">Delete</span>
              </Button>
            </div>
          </div>

          <Button
            variant="default"
            className="flex items-center gap-2 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-medium px-6 py-2 mt-2 w-full sm:w-auto justify-center"
          >
            <Wand2 className="h-5 w-5" />
            Try Your Brand Voice In Builder
          </Button>
        </div>
      ))}
    </div>
  )
}
