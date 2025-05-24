"use client"

import { useState, useEffect } from "react"
import Button from "@/components/ui/Button"
import Textarea from "@/components/ui/Forms/FormTextArea"
import type { BrandVoice } from "./brand-voice-container"

interface BrandVoiceFormProps {
  onSave: (voice: BrandVoice) => void
  onCancel: () => void
  editingVoice: BrandVoice | null
}

export default function BrandVoiceForm({ onSave, onCancel, editingVoice }: BrandVoiceFormProps) {
  const [text, setText] = useState(editingVoice?.title || "")
  const maxLength = 500

  useEffect(() => {
    if (editingVoice) {
      setText(editingVoice.title)
    }
  }, [editingVoice])

  const handleSave = () => {
    if (!text.trim()) return

    onSave({
      id: editingVoice?.id || Date.now().toString(),
      title: text.trim(),
      description: "",
    })
  }

  return (
    <div className="max-w-[640px] w-full px-2 sm:px-0">
      <div className="mb-4">
        <Textarea
          placeholder="Our Voice is Confident"
          id="brand-voice-title"
          className={`resize-none min-h-[86px] w-full max-w-[640px] border border-[#EAECF2] rounded-[8px] p-[12px] text-[16px] font-inter text-[#111827] focus:border-[#2563eb] focus:ring-1 focus:ring-[#2563eb] outline-none transition-colors bg-transparent`}
          value={text}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
            if (e.target.value.length <= maxLength) setText(e.target.value)
          }}
        />
        <div className="text-right text-sm text-gray-500">
          {text.length}/{maxLength}
        </div>
      </div>
      <div className="flex flex-col sm:flex-row justify-end gap-2 mt-4">
        <Button
          variant="secondary"
          onClick={onCancel}
          className="rounded-full border border-[#2563eb] text-[#2563eb] font-medium bg-white hover:bg-blue-50 px-6 py-2 w-full sm:w-auto"
        >
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          disabled={!text.trim()}
          className="rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-medium px-6 py-2 w-full sm:w-auto"
        >
          Save
        </Button>
      </div>
    </div>
  )
}
