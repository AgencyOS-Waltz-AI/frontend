'use client'

import { useCallback } from 'react'
import { Copy } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import BrandKitHeader from '@/components/brands-kit/helper-component/BrandKitHeader'
import { LogotypesSection } from '@/components/brands-kit/logotypes/logotypes-section'
import { ColorSelector } from '@/components/brands-kit/color-picker/color-selector'
import { TextStyles } from '@/components/brands-kit/text-styles/text-styles'
import { SocialHandlesSection } from '@/components/brands-kit/social-handles/social-handles-section'
import BrandVoice from '@/components/brands-kit/brand-voice/brand-voice-container'
import TaglineContainer from '@/components/brands-kit/tagline/tagline-container'
import CustomFontsContainer from '@/components/brands-kit/custom-fonts/custom-fonts-container'

export default function Page({ params }: { params: { id: string } }) {
  const { id } = params

  const handleDelete = useCallback(() => {
    console.log(`Deleting Brand Kit: ${id}`)
  }, [id])

  const handleShare = useCallback(() => {
    console.log(`Sharing Brand Kit: ${id}`)
  }, [id])

  return (
    <div className='w-full space-y-8 px-4 py-6 sm:px-6 md:px-10 lg:px-[30px] lg:py-8'>
      <BrandKitHeader
        id={id}
        showButtons
        onShareConfirm={handleShare}
        onDeleteConfirm={handleDelete}
      />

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
          <ColorSelector />
          <TextStyles />
          <BrandVoice />
          <TaglineContainer />
          <SocialHandlesSection />
        </TabsContent>
        <TabsContent value='fonts' className='space-y-8'>
          <CustomFontsContainer />
        </TabsContent>
      </Tabs>
    </div>
  )
}