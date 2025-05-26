'use client'

import { LogotypesSection } from '@/components/brands-kit/logotypes/logotypes-section'
import ActionModal from '@/components/brands-kit/modals/action-brandkit-modal'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'
import Button from '@/components/ui/Button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Title from '@/components/ui/Title'
import { useState, useEffect } from 'react'
import { Share2Icon, Tally1Icon, Copy, Loader } from 'lucide-react'
import { ColorSelector } from '@/components/brands-kit/color-picker/color-selector'
import { TextStyles } from '@/components/brands-kit/text-styles/text-styles'
import { SocialHandlesSection } from '@/components/brands-kit/social-handles/social-handles-section'
import BrandVoice from '@/components/brands-kit/brand-voice/brand-voice-container'
import CustomFontsContainer from '@/components/brands-kit/custom-fonts/custom-fonts-container'
import TaglineContainer from '@/components/brands-kit/tagline/tagline-container'
import { fetchBrandRepositoryById, deleteBrandRepository, BrandRepositoryResponse } from '@/lib/brand-repo-services'
import { useRouter } from 'next/navigation'

export default function Page({ params }: { params: { id: string } }) {
  const { id } = params
  const router = useRouter()

  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [isShareOpen, setIsShareOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [repository, setRepository] = useState<BrandRepositoryResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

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
      router.push('/brand-kits')
    } else {
      setLoading(false)
    }
    
    setIsDeleteOpen(false)
  }

  const handleShare = () => {
    // Implementation for sharing functionality
    console.log(`Sharing Brand Kit: ${id}`)
    setIsShareOpen(false)
  }

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader className="h-8 w-8 animate-spin text-blue-500" />
      </div>
    )
  }

  if (error || !repository) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center">
        <h2 className="text-2xl font-semibold text-gray-800">
          {error || 'Brand kit not found'}
        </h2>
        <p className="mt-2 text-gray-600">
          The brand kit you are looking for does not exist or you do not have access to it.
        </p>
        <Button 
          onClick={() => router.push('/brand-kits')}
          className="mt-6 rounded-full bg-blue-600 px-6 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Go Back to Brand Kits
        </Button>
      </div>
    )
  }

  return (
    <div className='w-full space-y-8 px-4 py-6 sm:px-6 md:px-10 lg:px-[30px] lg:py-8'>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href='/brand-kits'>Brands Kit</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>
            <Tally1Icon />
          </BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbPage className='text-ui-plainBlue'>{repository.brandName}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className='flex items-center justify-between border-b border-gray-200 pb-5'>
        <div>
          <Title tag='h2' text={repository.brandName} className='text-2xl leading-[56px]' />
          <h3 className='mt-1 text-sm text-ui-plainGrey'>
            Manage your brand assets in easy way
          </h3>
        </div>
        <div className='flex items-center gap-3'>
          <Button
            onClick={() => setIsShareOpen(true)}
            className='flex items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100'
          >
            <Share2Icon size={15} />
            Share
          </Button>

          <Button
            onClick={() => setIsDeleteOpen(true)}
            className='w-84 rounded-full bg-[#EB0004] px-4 py-2 text-sm font-medium text-white hover:bg-red-700'
          >
            Delete
          </Button>
        </div>
      </div>

      {isDeleteOpen && (
        <ActionModal
          onClose={() => setIsDeleteOpen(false)}
          handleSubmit={handleDelete}
          title='Delete this Brand Kit?'
          description={
            <>
              You&apos;re about to delete{' '}
              <span className='font-medium text-gray-800'>{repository.brandName}</span>. This is
              permanent and can not be undone.
            </>
          }
          actionLabel='Delete'
          isDestructive
        />
      )}

      {isShareOpen && (
        <ActionModal
          onClose={() => setIsShareOpen(false)}
          handleSubmit={handleShare}
          title='Share your Brand Kit'
          description='Anyone in agency can use it.'
          actionLabel={
            <span className='flex items-center gap-2'>
              <Copy className='h-4 w-4' />
              Copy Link
            </span>
          }
        />
      )}

      <Tabs defaultValue='styles' className='w-full'>
        <TabsList className='w-full justify-start overflow-x-auto rounded-none border-b bg-transparent'>
          <TabsTrigger
            value='styles'
            className='relative bg-transparent after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-transparent data-[state=active]:text-ui-blue data-[state=active]:shadow-none data-[state=active]:after:bg-blue-300'
          >
            Styles
          </TabsTrigger>
          <TabsTrigger
            value='fonts'
            className='relative bg-transparent after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-transparent data-[state=active]:text-ui-blue data-[state=active]:shadow-none data-[state=active]:after:bg-blue-300'
          >
            Fonts
          </TabsTrigger>
        </TabsList>
        <TabsContent value='styles' className='space-y-8'>
          <LogotypesSection />
          <ColorSelector 
            initialColors={repository.styleAssets?.colors} 
          />
          <TextStyles />
          <BrandVoice />
          <TaglineContainer />
          <SocialHandlesSection />
        </TabsContent>
        <TabsContent value='fonts' className='space-y-8'>
          <CustomFontsContainer 
            initialFonts={repository.fontAssets?.fonts}
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}