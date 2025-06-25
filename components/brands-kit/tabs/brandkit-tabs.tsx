import React from 'react'
import BrandVoice from '@/components/brands-kit/brand-voice/brand-voice-container'
import TaglineContainer from '@/components/brands-kit/tagline/tagline-container'
import CustomFontsContainer from '@/components/brands-kit/custom-fonts/custom-fonts-container'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { LogotypesSection } from '@/components/brands-kit/logotypes/logotypes-section'
import { ColorSelector } from '@/components/brands-kit/color-picker/color-selector'
import { TextStyles } from '@/components/brands-kit/text-styles/text-styles'
import { SocialHandlesSection } from '@/components/brands-kit/social-handles/social-handles-section'

const BrandkitTabs = () => {
  return (
    <Tabs defaultValue='styles' className='w-full'>
      <TabsList className='w-full justify-start overflow-x-auto overflow-y-hidden rounded-none border-b bg-transparent pb-4'>
        <TabsTrigger
          value='styles'
          className='relative top-2.5 bg-transparent text-sm font-semibold text-gray-500 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-transparent data-[state=active]:text-gray-900 data-[state=active]:shadow-none data-[state=active]:after:bg-orange-500'
        >
          Styles
        </TabsTrigger>
        <TabsTrigger
          value='fonts'
          className='relative top-2.5 bg-transparent text-sm font-semibold text-gray-500 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-transparent data-[state=active]:text-gray-900 data-[state=active]:shadow-none data-[state=active]:after:bg-orange-500'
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
  )
}

export default BrandkitTabs
