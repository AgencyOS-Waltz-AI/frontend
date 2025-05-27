'use client'

import { TEXT_STYLE_CATEGORY } from './constants'
import { useTextStyles } from './hooks/use-text-styles'
import TextStyleSection from './text-style-section'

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

  return (
    <div>
      <div className='overflow-hidden rounded-lg border'>
        <div className='p-6'>
          <TextStylesHeader />
          <div className='space-y-6'>
            <div className='flex flex-col gap-6'>
              {TEXT_STYLE_CATEGORY.map(({ category, title }) => (
                <TextStyleSection
                  key={category}
                  category={category}
                  title={title}
                  fontSettings={fontSettings[category]}
                  editingCategory={editingCategory}
                  onEdit={() => handleEdit(category)}
                  onCancel={handleCancel}
                  onSave={() => handleSave(fontSettings[category], category)}
                  updateFontSetting={updateFontSetting(category)}
                  loading={loading}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const TextStylesHeader: React.FC = () => (
  <>
    <h2 className='mb-2 text-lg font-semibold'>Text Styles</h2>
    <p className='mb-6 text-[14px] text-gray-600'>
      Set up the default fonts of the maintext elements for all new pages.
    </p>
  </>
)
