'use client'

import { useState, useEffect } from 'react'
import Button from '@/components/ui/Button'
import Textarea from '@/components/ui/Forms/FormTextArea'
import type { BrandVoice } from './brand-voice-container'
import { updateBrandRepository } from '@/lib/brand-repo-services'
import { useBrandKit } from '@/context/brands-kit/brandskit-context'
import { Loader2 } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

interface BrandVoiceFormProps {
  onSave: (voice: string) => void
  onCancel: () => void
  editingVoice: string | null
  loading: boolean
  setLoading: (loading: boolean) => void
}

export default function BrandVoiceForm({
  onSave,
  onCancel,
  editingVoice,
  loading,
  setLoading
}: BrandVoiceFormProps) {
  const [text, setText] = useState(editingVoice || '')
  const maxLength = 500

  const { brandKitId } = useBrandKit()
  const { toast } = useToast()

  useEffect(() => {
    if (editingVoice) {
      setText(editingVoice)
    }
  }, [editingVoice])

  const handleSave = async () => {
    if (!text.trim() || loading) return
    setLoading(true)

    try {
      const response = await updateBrandRepository(brandKitId ?? '', {
        brandVoice: text.trim()
      })
      toast({
        title: 'Brand kit voice',
        description: 'Brand kit voice has been successfully saved.',
        variant: 'success'
      })
      onSave(response?.styleAssets?.brandVoice?.trim())
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='w-full max-w-[640px] px-2 sm:px-0'>
      <div className='mb-4'>
        <Textarea
          placeholder='Our Voice is Confident'
          id='brand-voice-title'
          className={`font-inter min-h-[86px] w-full max-w-[640px] resize-none rounded-[8px] border border-[#EAECF2] bg-transparent p-[12px] text-[16px] text-[#111827] outline-none transition-colors focus:border-primary-100 focus:ring-1 focus:ring-primary-100`}
          value={text}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
            if (e.target.value.length <= maxLength) setText(e.target.value)
          }}
        />
        <div className='text-right text-sm text-gray-500'>
          {text.length}/{maxLength}
        </div>
      </div>
      <div className='mt-4 flex flex-col justify-end gap-2 sm:flex-row'>
        <Button
          variant='secondary'
          onClick={onCancel}
          className='w-full rounded-full border border-primary-100 bg-white px-6 py-2 font-medium text-primary-500 hover:bg-primary-50 sm:w-auto'
        >
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          disabled={!text.trim() || loading}
          className='w-full rounded-full bg-primary-500 px-6 py-2 font-medium text-white hover:bg-primary-600 sm:w-auto'
        >
          {loading ? <Loader2 className='h-4 w-4 animate-spin' /> : 'Save'}
        </Button>
      </div>
    </div>
  )
}
