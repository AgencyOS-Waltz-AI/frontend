"use client"

import type { BrandVoice } from "./brand-voice-container"
import Button from "@/components/ui/Button"
import { Pencil, Trash2 } from "lucide-react"

interface BrandVoiceCardProps {
  voice: BrandVoice
  onEdit: (voice: BrandVoice) => void
  onDelete: (id: string) => void
}

export default function BrandVoiceCard({ voice, onEdit, onDelete }: BrandVoiceCardProps) {
  return (
    <div className="border border-gray-100 rounded-xl p-6 flex items-center justify-between bg-white">
      <span className="font-inter text-lg text-gray-900 font-medium">{voice.title}</span>
      <div className="flex gap-2">
        <Button variant="cta" size="icon" onClick={() => onEdit(voice)} className="h-8 w-8 bg-primary-500 hover:bg-primary-600">
          <Pencil className="h-4 w-4" />
          <span className="sr-only">Edit</span>
        </Button>
        <Button
          variant="cta"
          size="icon"
          onClick={() => onDelete(voice.id)}
          className="h-8 w-8 text-red-500 hover:text-red-600 bg-red-100"
        >
          <Trash2 className="h-4 w-4" />
          <span className="sr-only">Delete</span>
        </Button>
      </div>
    </div>
  )
}
