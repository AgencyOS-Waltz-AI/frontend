"use client"

import { useEffect, useState } from "react"
import BrandVoiceHeader from "./brand-voice-header"
import BrandVoiceDescription from "./brand-voice-description"
import BrandVoiceForm from "./brand-voice-form"
import BrandVoiceList from "./brand-voice-list"
import Button from "@/components/ui/Button"
import { Plus } from "lucide-react"
import { useBrandKit } from "@/context/brands-kit/brandskit-context"
import { updateBrandRepository } from "@/lib/brand-repo-services"

export type BrandVoice = {
  id: string
  title: string
  description: string
}

export default function BrandVoiceContainer() {
  const [showForm, setShowForm] = useState(false)
  const [brandVoice, setBrandVoice] = useState<string>()
  const [editingVoice, setEditingVoice] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const { repository, brandKitId } = useBrandKit()

  useEffect(() => {
    if (repository?.styleAssets?.brandVoice) {
      setBrandVoice(repository?.styleAssets?.brandVoice)
    }
  }, [repository])

  const handleAddVoice = () => {
    setShowForm(true)
    setEditingVoice(null)
  }

  const handleSaveVoice = (voice: string) => {
    setBrandVoice(voice)
    setShowForm(false)
    setEditingVoice(null)
  }

  const handleEditVoice = (voice: string) => {
    setEditingVoice(voice)
    setShowForm(true)
  }

  const handleDeleteVoice = async () => {
    setLoading(true)
    try {
      const response = await updateBrandRepository(brandKitId ?? '', {
        brandVoice: ''
      })
      setBrandVoice("")
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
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
          <BrandVoiceForm onSave={handleSaveVoice} onCancel={handleCancel} editingVoice={editingVoice} loading={loading} setLoading={setLoading} />
        ) : brandVoice ? (
          <BrandVoiceList voice={brandVoice} onEdit={handleEditVoice} onDelete={handleDeleteVoice} loading={loading} />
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
