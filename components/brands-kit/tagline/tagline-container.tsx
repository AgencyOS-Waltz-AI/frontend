'use client'

import { useEffect, useState } from 'react'
import TaglineHeader from './tagline-header'
import TaglineDescription from './tagline-description'
import TaglineForm, { Tagline } from './tagline-form'
import TaglineList from './tagline-list'
import Button from '@/components/ui/Button'
import { Plus } from 'lucide-react'
import { useBrandKit } from '@/context/brands-kit/brandskit-context'
import {
  deleteBrandRepository,
  updateBrandRepository
} from '@/lib/brand-repo-services'
import { useToast } from '@/hooks/use-toast'

export default function TaglineContainer() {
  const [showForm, setShowForm] = useState(false)
  const [tagline, setTagline] = useState<string>()
  const [loading, setLoading] = useState(false)
  const [editingTagline, setEditingTagline] = useState<string | null>(null)
  const { toast } = useToast()
  const { repository, brandKitId } = useBrandKit()

  useEffect(() => {
    if (repository?.styleAssets?.tagline) {
      setTagline(repository?.styleAssets?.tagline)
    }
  }, [repository])

  const handleAddTagline = () => {
    setShowForm(true)
    setEditingTagline(null)
  }

  const handleSaveTagline = (tagline: string) => {
    setTagline(tagline)

    setShowForm(false)
    setEditingTagline(null)
  }

  const handleEditTagline = (tagline: string) => {
    setEditingTagline(tagline)
    setShowForm(true)
  }

  const handleDeleteTagline = async () => {
    setLoading(true)
    try {
      const response = await updateBrandRepository(brandKitId ?? '', {
        tagline: ''
      })
      toast({
        title: 'Brand kit',
        description: 'Brand kit tag line deleted successfully!',
        variant: 'success'
      })
      setTagline('')
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingTagline(null)
  }

  return (
    <div className='overflow-hidden rounded-lg border border-gray-100'>
      <TaglineHeader />
      <div className='space-y-6 p-6'>
        <TaglineDescription />
        {showForm ? (
          <TaglineForm
            onSave={handleSaveTagline}
            onCancel={handleCancel}
            editingTagline={editingTagline}
            loading={loading}
            setLoading={setLoading}
          />
        ) : tagline ? (
          <TaglineList
            tagline={tagline}
            onEdit={handleEditTagline}
            onDelete={handleDeleteTagline}
            loading={loading}
          />
        ) : (
          <Button
            variant='secondary'
            onClick={handleAddTagline}
            className='flex items-center gap-2 rounded-full border border-gray-300 bg-white px-6 py-2 font-medium text-gray-600 hover:bg-gray-50'
          >
            <Plus className='h-5 w-5' />
            Add Your Tagline
          </Button>
        )}
      </div>
    </div>
  )
}
