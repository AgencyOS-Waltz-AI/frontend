'use client'

import { useEffect, useState } from 'react'
import { SocialMediaItem } from './social-media-item'
import { AddSocialMediaDialog } from './add-social-media-dialog'
import { Plus } from 'lucide-react'
import { updateBrandRepository } from '@/lib/brand-repo-services'
import { useBrandKit } from '@/context/brands-kit/brandskit-context'
import { useToast } from '@/hooks/use-toast'

export type SocialMedia = {
  platform: string
  accountUrl: string
  url?: string
}

export function SocialHandlesSection() {
  const [socialMedias, setSocialMedias] = useState<SocialMedia[]>([])
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [loadingItem, setLoadingItem] = useState<string | null>(null)
  const [addLoading, setAddLoading] = useState(false)
  const { toast } = useToast()

  const { brandKitId, repository } = useBrandKit()

  useEffect(() => {
    if (repository?.styleAssets?.social_handles) {
      setSocialMedias(repository?.styleAssets?.social_handles)
    }
  }, [repository, brandKitId])

  const handleAddSocialMedia = async (
    newSocialMedia: SocialMedia,
  ) => {
    try {
      setAddLoading(true)
      const response = await updateBrandRepository(
        brandKitId ?? '',
        {
          icon_metadata: {
            ...newSocialMedia
          }
        },
        undefined,
      )

      if (response?.styleAssets?.social_handles) {
        setSocialMedias(response?.styleAssets?.social_handles)
      }
      toast({
        title: 'Brand kit',
        description: 'Brand kit social link added successfully!',
        variant: 'success'
      })
      setIsAddDialogOpen(false)
    } catch (error) {
      console.error(error)
      if (error) {
        toast({
          title: 'Brand kit',
          description: 'Brand kit unable to add social link.',
          variant: 'destructive'
        })
      }
    } finally {
      setAddLoading(false)
    }
  }

  const handleDeleteSocialMedia = async (id: string) => {
    try {
      setLoadingItem(id)
      const newSocialMedias = socialMedias.filter(social => social.platform.toLowerCase() !== id)
      const response = await updateBrandRepository(brandKitId ?? '', {
        social_handles: newSocialMedias
      })
      if (response?.styleAssets?.social_handles) {
        setSocialMedias(response?.styleAssets?.social_handles)
      }
      toast({
        title: 'Brand kit',
        description: 'Brand kit social link deleted successfully!',
        variant: 'success'
      })
    } catch (error) {
      console.error(error)
    } finally {
      setLoadingItem(null)
    }
  }

  return (
    <div className='w-full overflow-hidden rounded-lg border border-gray-100'>
      <div className='p-4'>
        <h1 className='mb-2 text-lg font-bold text-gray-900'>Social Handles</h1>
      </div>
      <div className='max-w-[640px] p-4'>
        <h2 className='mb-2 text-lg font-bold text-gray-900'>
          Put your social medias in one place
        </h2>
        <p className='mb-6 text-sm text-gray-600'>
          Add your brand&apos;s official social media usernames to ensure
          consistency and make it easy for others to find and tag your brand
          across platforms.
        </p>

        <div className='flex flex-wrap gap-4'>
          {socialMedias.map((social, id) => (
            <SocialMediaItem
              key={id}
              socialMedia={social}
              onDelete={handleDeleteSocialMedia}
              isLoading={loadingItem === social.platform.toLowerCase()}
              setLoadingItem={setLoadingItem}
            />
          ))}

          <button
            onClick={() => setIsAddDialogOpen(true)}
            className='flex h-[132px] w-[132px] items-center justify-center rounded-[12px] text-[#6B7280] transition-colors hover:bg-primary-50 hover:text-primary-500'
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
        setOpen={setIsAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onAdd={async (socialMedia) => {
          await handleAddSocialMedia(socialMedia);
          return true;
        }}
        loading={addLoading}
      />
    </div>
  )
}
