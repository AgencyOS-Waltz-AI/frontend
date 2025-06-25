'use client'

import ActionModal from '@/components/brands-kit/modals/action-brandkit-modal'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Title from '@/components/ui/Title'
import { Share2Icon, Tally1Icon, Copy, LoaderIcon } from 'lucide-react'
import { ColorSelector } from '@/components/brands-kit/color-picker/color-selector'
import { TextStyles } from '@/components/brands-kit/text-styles/text-styles'
import { SocialHandlesSection } from '@/components/brands-kit/social-handles/social-handles-section'

import BrandVoice from '@/components/brands-kit/brand-voice/brand-voice-container'
import CustomFontsContainer from '@/components/brands-kit/custom-fonts/custom-fonts-container'
import TaglineContainer from '@/components/brands-kit/tagline/tagline-container'

import ActionButton from '@/components/brands-kit/buttons/action-button'
import BrandkitTabs from '@/components/brands-kit/tabs/brandkit-tabs'
import {
  fetchBrandRepositoryById,
  deleteBrandRepository,
  shareBrandRepository
} from '@/lib/brand-repo-services'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useState } from 'react'
import { Button } from '@/components/ui/sidebarButton'
import { useBrandKit } from '@/context/brands-kit/brandskit-context'
import { useBrandKitActions } from '@/components/brands-kit/hooks/useBrandkitActions'
import { LogotypesSection } from '@/components/brands-kit/logotypes/logotypes-section'
import GenericBreadcrumb from '@/components/shared/Breadcrumbs/GenericBreadcrumb'
import PageHeader from '@/components/shared/Header/PageHeader'
import Loader from '@/components/shared/Loader/Loader'
import { useToast } from '@/hooks/use-toast'

export default function Page({ params }: { params: { id: string } }) {
  const { id } = params
  const { setBrandKitId, repository, setRepository } = useBrandKit()

  useEffect(() => {
    setBrandKitId(id)
  }, [id])

  const router = useRouter()
  const { deleteModal, shareModal } = useBrandKitActions(id)

  const path = usePathname()

  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [isShareOpen, setIsShareOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  const [error, setError] = useState<string | null>(null)
  const [isSharing, setIsSharing] = useState(false)
  const [shareUrl, setShareUrl] = useState('')
  const { toast } = useToast()

  // Fetch repository data when component mounts
  useEffect(() => {
    const loadRepository = async () => {
      setLoading(true)
      setError(null)

      try {
        const repo = await fetchBrandRepositoryById(id)

        if (repo) {
          setRepository(repo)
        } else {
          setError('Repository not found')
        }
      } catch (err) {
        console.error('Error loading repository:', err)
        setError('Failed to load brand kit')
      } finally {
        setLoading(false)
      }
    }

    loadRepository()
  }, [id])

  const handleDelete = async () => {
    setLoading(true)
    const success = await deleteBrandRepository(id)

    if (success) {
      // Navigate back to the main brand kits page
      toast({
        title: 'Brand kit',
        description: 'Brand kit deleted successfully',
        variant: 'success'
      })
      router.push('/brand-kits')
    } else {
      setLoading(false)
    }

    setIsDeleteOpen(false)
  }

  const handleShare = async () => {
    setIsSharing(true)
    try {
      const shareResponse = await shareBrandRepository(id)

      if (shareResponse) {
        const baseUrl = window.location.origin
        const fullShareUrl = `${baseUrl}${shareResponse.share_url}`

        setShareUrl(fullShareUrl)

        await navigator.clipboard.writeText(fullShareUrl)
      }
      toast({
        title: 'Brand kit',
        description: 'Brand kit Share link generated successfully!',
        variant: 'success'
      })
    } catch (error) {
      console.error('Error sharing brand kit:', error)
      if (error) {
        toast({
          title: 'Brand kit',
          description: 'Brand kit Share link generated successfully!',
          variant: 'destructive'
        })
      }
    } finally {
      setIsSharing(false)
    }
  }

  if (loading) {
    return (
      <div className='flex h-screen w-full items-center justify-center'>
        <Loader />
      </div>
    )
  }

  if (error || !repository) {
    return (
      <div className='flex h-screen w-full flex-col items-center justify-center'>
        <h2 className='text-2xl font-semibold text-gray-800'>
          {error || 'Brand kit not found'}
        </h2>
        <p className='mt-2 text-gray-600'>
          The brand kit you are looking for does not exist or you do not have
          access to it.
        </p>
        <Button
          onClick={() => router.push('/brand-kits')}
          className='mt-6 rounded-full bg-blue-600 px-6 py-2 text-sm font-medium text-white hover:bg-blue-700'
        >
          Go Back to Brand Kits
        </Button>
      </div>
    )
  }

  // replace the last index of the path with the brand name
  const breadcrumbPath = path.split('/').slice(0, -1).join('/')
  const newPath = `${breadcrumbPath}/${repository.brandName}`

  return (
    <div className='w-full space-y-8 px-4 py-6 sm:px-6 md:px-10 lg:px-[30px] lg:py-8'>
      <GenericBreadcrumb path={newPath} />

      <PageHeader
        title={repository?.brandName ?? ''}
        description='Manage your brand assets in easy way'
      >
        <div className='flex items-center gap-3'>
          <ActionButton
            label='Share'
            variant='share'
            onClick={shareModal.open}
          />
          <ActionButton
            label='Delete'
            variant='delete'
            onClick={deleteModal.open}
          />
        </div>
      </PageHeader>

      {deleteModal.isOpen && (
        <ActionModal
          onClose={deleteModal.close}
          handleSubmit={handleDelete}
          title='Delete this Brand Kit?'
          description={
            <>
              You&apos;re about to delete{' '}
              <span className='font-medium text-gray-800'>
                {repository.brandName}
              </span>
              . This is permanent and can not be undone.
            </>
          }
          actionLabel='Delete'
          variant='delete'
        />
      )}

      {shareModal.isOpen && (
        <ActionModal
          onClose={() => {
            setIsShareOpen(false)
            setShareUrl('')
            shareModal.close()
          }}
          handleSubmit={
            shareUrl
              ? async () => {
                  await navigator.clipboard.writeText(shareUrl)
                }
              : handleShare
          }
          title='Share your Brand Kit'
          description={
            shareUrl ? (
              <div className='mt-2'>
                <p className='mb-2'>Anyone with this link can use it:</p>
                <div className='flex items-center gap-2 rounded-md border border-gray-200 bg-gray-50 p-2'>
                  <input
                    type='text'
                    value={shareUrl}
                    readOnly
                    className='w-full bg-transparent text-sm outline-none'
                  />
                </div>
              </div>
            ) : (
              'Generate a shareable link to give others access to this brand kit.'
            )
          }
          actionLabel={
            isSharing ? (
              <span className='flex items-center gap-2'>
                <LoaderIcon className='h-4 w-4 animate-spin' />
                Generating...
              </span>
            ) : shareUrl ? (
              <span className='flex items-center gap-2'>
                <Copy className='h-4 w-4' />
                Copy Link
              </span>
            ) : (
              <span className='flex items-center gap-2'>
                <Share2Icon className='h-4 w-4' />
                Generate Link
              </span>
            )
          }
        />
      )}

      <BrandkitTabs />
    </div>
  )
}
