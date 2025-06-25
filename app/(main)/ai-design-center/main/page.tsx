'use client'
import { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import PromptInput from '../components/PromptInput'
// import ToolsGrid from '../components/ToolsGrid'
import CategoryTabs from '../components/CategoryTabs'
import ImageGallery from '../components/ImageGallery'
import {
  categories
  // tools
} from '../lib/constants'
import { PromptInputOptions } from '../lib/types'
import { useImageAssets } from '@/hooks/business-logic-hooks/useImageAssets'
import { useIsMobile } from '@/hooks/use-mobile'
export default function AIDesignCenter() {
  const isMobile = useIsMobile()
  const [selectedCategory, setSelectedCategory] = useState(categories[0])
  const [prompt, setPrompt] = useState('')
  const router = useRouter()
  const { preGeneratedImages, isPreGeneratedLoading, fetchPreGeneratedImages } =
    useImageAssets({ shouldFetchFolders: false, disableOldFolderLogic: true })

  const fetchByCategory = useCallback(
    async (category: string) => {
      try {
        await fetchPreGeneratedImages(category)
      } catch (err) {
        console.error('Error fetching pre-generated images:', err)
      }
    },
    [fetchPreGeneratedImages]
  )

  useEffect(() => {
    fetchByCategory(selectedCategory.value)
  }, [fetchByCategory, selectedCategory])

  const handleCategorySelect = (categoryValue: string) => {
    const selected =
      categories.find(c => c.value === categoryValue) || categories[0]
    setSelectedCategory(selected)
  }

  const handleGenerate = (promptInputOptions: PromptInputOptions) => {
    if (prompt.trim()) {
      const params = new URLSearchParams({
        prompt: prompt.trim(),
        ...promptInputOptions
      })

      router.push(`/ai-design-center/generate-image?${params.toString()}`)
    }
  }

  return (
    <div className={`flex flex-col ${isMobile ? 'py-6 px-4' : 'py-6 px-8'}`}>
      <div className='mb-8 text-center'>
        {/* <h1 className="text-2xl font-bold mb-2">
          Describe your ideas and generate images
        </h1>
        <p className="text-gray-600">
          Transform your words into visual masterpieces: Leverage AI technology to craft breathtaking images.
        </p> */}

        <PromptInput
          value={prompt}
          onChange={setPrompt}
          // onGenerate={() => {/* Handle generation */}}
          onGenerate={handleGenerate}
        />
      </div>

      {/* <section className="mb-12">
        <h2 className="text-lg font-semibold mb-4">Your tools in one place</h2>
        <ToolsGrid tools={tools} />
      </section> */}

      <section>
        <h2 className='mb-4 text-lg max-md:text-[16px] font-semibold'>
          Start your prompt with our crafted templates
        </h2>
        <CategoryTabs categories={categories} onSelect={handleCategorySelect} isLoading={isPreGeneratedLoading} />
        <ImageGallery
          images={preGeneratedImages}
          isLoading={isPreGeneratedLoading}
        />
      </section>
    </div>
  )
}
