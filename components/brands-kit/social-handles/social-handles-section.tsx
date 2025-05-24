'use client'

import { useState } from 'react'
import { SocialMediaItem } from './social-media-item'
import { AddSocialMediaDialog } from './add-social-media-dialog'
import { Plus } from 'lucide-react'

export type SocialMedia = {
  id: string
  platform: string
  url: string
  iconUrl?: string
  customIcon?: boolean
}

export function SocialHandlesSection() {
  const [socialMedias, setSocialMedias] = useState<SocialMedia[]>([])
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  const handleAddSocialMedia = (newSocialMedia: SocialMedia) => {
    setSocialMedias(prev => [...prev, newSocialMedia])
    setIsAddDialogOpen(false)
  }

  const handleDeleteSocialMedia = (id: string) => {
    setSocialMedias(prev => prev.filter(social => social.id !== id))
  }

  return (
    <div className='w-full overflow-hidden rounded-lg border'>
      <div className='border-b p-4'>
        <h1 className='mb-2 text-lg font-semibold'>Social Handles</h1>
      </div>
      <div className='max-w-[640px] p-4'>
        <h2 className='mb-2 text-xl font-medium'>
          Put your social medias in one place
        </h2>
        <p className='mb-6 text-[14px] text-gray-600'>
          Add your brand&apos;s official social media usernames to ensure
          consistency and make it easy for others to find and tag your brand
          across platforms.
        </p>

        <div className='flex flex-wrap gap-4'>
          {socialMedias.map(social => (
            <SocialMediaItem
              key={social.id}
              socialMedia={social}
              onDelete={handleDeleteSocialMedia}
            />
          ))}

          <button
            onClick={() => setIsAddDialogOpen(true)}
            className='flex h-[132px] w-[132px] items-center justify-center rounded-[12px] text-[#6B7280] transition-colors hover:bg-slate-50'
            style={{
              borderWidth: '1.5px',
              borderStyle: 'dashed',
              borderColor: '#D3D6DA',
              borderRadius: '12px',
              borderImage:
                'repeating-linear-gradient(45deg, #D3D6DA 0 8px, transparent 8px 14px) 1'
            }}
          >
            <span className='font-inter flex items-center gap-2 text-center text-[16px] font-semibold leading-[20px] tracking-normal'>
              <Plus className='h-5 w-5' />
              Add New
            </span>
          </button>
        </div>
      </div>

      <AddSocialMediaDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onAdd={handleAddSocialMedia}
      />
    </div>
  )
}
