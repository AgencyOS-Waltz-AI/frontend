'use client'

import { useToast } from '@/hooks/use-toast'
import { TEXT_STYLE_CATEGORY } from './constants'
import { useTextStyles } from './hooks/use-text-styles'
import TextStyleSection from './text-style-section'
import { FontSettings, TextStyleCategory } from './type'

export function TextStyles() {
  const {
    editingCategory,
    fontSettings,
    handleEdit,
    handleCancel,
    handleSave,
    updateFontSetting,
    loading
  } = useTextStyles()

  const { toast } = useToast()

  // Wrapper for handleSave with toast handling
  const handleSaveWithToast = async (
    settings: FontSettings,
    category: TextStyleCategory
  ) => {
    try {
      await handleSave(settings, category)
      toast({
        title: 'Text Styles',
        description: 'Text style saved successfully!',
        variant: 'success'
      })
    } catch (error) {
      console.error('Failed to save text style:', error)
      toast({
        title: 'Text Styles',
        description: 'Failed to save text style. Please try again.',
        variant: 'destructive'
      })
    }
  }

  return (
    <div>
      <div className='overflow-hidden rounded-lg border border-gray-100'>
        <div className='p-6'>
          <TextStylesHeader />
          <div className='space-y-6'>
            <div className='flex flex-col gap-6'>
              {TEXT_STYLE_CATEGORY.map(
                ({ category, title, titleStyleClass }) => (
                  <TextStyleSection
                    key={category}
                    category={category}
                    title={title}
                    titleStyleClass={titleStyleClass}
                    fontSettings={fontSettings[category]}
                    editingCategory={editingCategory}
                    onEdit={() => handleEdit(category)}
                    onCancel={handleCancel}
                    onSave={() =>
                      handleSaveWithToast(fontSettings[category], category)
                    }
                    updateFontSetting={updateFontSetting(category)}
                    loading={loading}
                  />
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const TextStylesHeader: React.FC = () => (
  <>
    <h2 className='mb-2 text-lg font-bold text-gray-900'>Text Styles</h2>
    <p className='font-regular mb-6 text-sm text-gray-900'>
      Set up the default fonts of the maintext elements for all new pages.
    </p>
  </>
)
