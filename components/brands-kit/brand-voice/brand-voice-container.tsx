"use client"

import { useState } from "react"
import BrandVoiceHeader from "./brand-voice-header"
import BrandVoiceDescription from "./brand-voice-description"
import BrandVoiceForm from "./brand-voice-form"
import BrandVoiceList from "./brand-voice-list"
import Button from "@/components/ui/Button"
import { Plus } from "lucide-react"

export type BrandVoice = {
  id: string
  title: string
  description: string
}

export default function BrandVoiceContainer() {
  const [showForm, setShowForm] = useState(false)
  const [brandVoices, setBrandVoices] = useState<BrandVoice[]>([])
  const [editingVoice, setEditingVoice] = useState<BrandVoice | null>(null)

  const handleAddVoice = () => {
    setShowForm(true)
    setEditingVoice(null)
  }

  const handleSaveVoice = (voice: BrandVoice) => {
    if (editingVoice) {
      // Update existing voice
      setBrandVoices(brandVoices.map((v) => (v.id === editingVoice.id ? voice : v)))
    } else {
      // Add new voice
      setBrandVoices([...brandVoices, voice])
    }
    setShowForm(false)
    setEditingVoice(null)
  }

  const handleEditVoice = (voice: BrandVoice) => {
    setEditingVoice(voice)
    setShowForm(true)
  }

  const handleDeleteVoice = (id: string) => {
    setBrandVoices(brandVoices.filter((voice) => voice.id !== id))
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingVoice(null)
  }

  return (
    <div className="border rounded-lg overflow-hidden">
      <BrandVoiceHeader />
      <div className="p-6 space-y-6">
        <BrandVoiceDescription />

        {showForm ? (
          <BrandVoiceForm onSave={handleSaveVoice} onCancel={handleCancel} editingVoice={editingVoice} />
        ) : brandVoices.length > 0 ? (
          <BrandVoiceList voices={brandVoices} onEdit={handleEditVoice} onDelete={handleDeleteVoice} />
        ) : (
          <Button
            variant="secondary"
            onClick={handleAddVoice}
            className="flex items-center gap-2 rounded-full border border-gray-300 text-gray-600 font-medium bg-white hover:bg-gray-50 px-6 py-2"
          >
            <Plus className="h-5 w-5" />
            Add Your Brand Voice
          </Button>
        )}
      </div>
    </div>
  )
}
