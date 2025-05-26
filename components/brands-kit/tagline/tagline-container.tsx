"use client"

import { useState } from "react"
import TaglineHeader from "./tagline-header"
import TaglineDescription from "./tagline-description"
import TaglineForm, { Tagline } from "./tagline-form"
import TaglineList from "./tagline-list"
import Button from "@/components/ui/Button"
import { Plus } from "lucide-react"

export default function TaglineContainer() {
  const [showForm, setShowForm] = useState(false)
  const [taglines, setTaglines] = useState<Tagline[]>([])
  const [editingTagline, setEditingTagline] = useState<Tagline | null>(null)

  const handleAddTagline = () => {
    setShowForm(true)
    setEditingTagline(null)
  }

  const handleSaveTagline = (tagline: Tagline) => {
    if (editingTagline) {
      setTaglines(taglines.map((t) => (t.id === editingTagline.id ? tagline : t)))
    } else {
      setTaglines([...taglines, tagline])
    }
    setShowForm(false)
    setEditingTagline(null)
  }

  const handleEditTagline = (tagline: Tagline) => {
    setEditingTagline(tagline)
    setShowForm(true)
  }

  const handleDeleteTagline = (id: string) => {
    setTaglines(taglines.filter((tagline) => tagline.id !== id))
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingTagline(null)
  }

  return (
    <div className="border rounded-lg overflow-hidden">
      <TaglineHeader />
      <div className="p-6 space-y-6">
        <TaglineDescription />
        {showForm ? (
          <TaglineForm onSave={handleSaveTagline} onCancel={handleCancel} editingTagline={editingTagline} />
        ) : taglines.length > 0 ? (
          <TaglineList taglines={taglines} onEdit={handleEditTagline} onDelete={handleDeleteTagline} />
        ) : (
          <Button
            variant="secondary"
            onClick={handleAddTagline}
            className="flex items-center gap-2 rounded-full border border-gray-300 text-gray-600 font-medium bg-white hover:bg-gray-50 px-6 py-2"
          >
            <Plus className="h-5 w-5" />
            Add Your Tagline
          </Button>
        )}
      </div>
    </div>
  )
} 