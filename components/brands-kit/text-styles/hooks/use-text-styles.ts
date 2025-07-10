import { useEffect, useState } from 'react'
import { FONT_SETTINGS } from '../constants'
import { FontSettings, TextStyleCategory, UseTextStylesReturn } from '../type'
import { useCallback } from 'react'
import { updateBrandRepository } from '@/lib/brand-repo-services'
import { useBrandKit } from '@/context/brands-kit/brandskit-context'

export const useTextStyles = (
  initialSettings = FONT_SETTINGS
): UseTextStylesReturn => {
  const [editingCategory, setEditingCategory] =
    useState<TextStyleCategory | null>(null)
  const [fontSettings, setFontSettings] =
    useState<Record<TextStyleCategory, FontSettings>>(initialSettings)
  const [originalSettings] =
    useState<Record<TextStyleCategory, FontSettings>>(initialSettings)

  const [loading, setLoading] = useState(false)

  const { brandKitId, repository } = useBrandKit()

  useEffect(() => {
    if (repository?.styleAssets?.textStyles?.heading) {
      setFontSettings(prev => ({
        ...prev,
        heading: repository.styleAssets?.textStyles?.heading
      }))
    }

    if (repository?.styleAssets?.textStyles?.subheading) {
      setFontSettings(prev => ({
        ...prev,
        subheading: repository.styleAssets?.textStyles?.subheading
      }))
    }

    if (repository?.styleAssets?.textStyles?.body) {
      setFontSettings(prev => ({
        ...prev,
        body: repository.styleAssets?.textStyles?.body
      }))
    }

    if (repository?.styleAssets?.textStyles?.buttons) {
      setFontSettings(prev => ({
        ...prev,
        buttons: repository.styleAssets?.textStyles?.buttons
      }))
    }
  }, [repository, brandKitId])

  // Edit actions
  const handleEdit = useCallback((category: TextStyleCategory) => {
    setEditingCategory(category)
  }, [])

  const handleCancel = useCallback(() => {
    if (editingCategory) {
      // Restore original settings for the category being edited
      setFontSettings(prev => ({
        ...prev,
        [editingCategory]: originalSettings[editingCategory]
      }))
    }
    setEditingCategory(null)
  }, [editingCategory, originalSettings])

  const handleSave = async (
    data: FontSettings,
    category: TextStyleCategory
  ) => {
    // console.log({ data, category })
    // Here you could add save logic (API call, validation, etc.)

    setLoading(true)

    try {
      const response = await updateBrandRepository(brandKitId ?? '', {
        textStyles: {
          [category]: data
        }
      })
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
    setEditingCategory(null)
  }
  // Font setting update function
  const updateFontSetting = useCallback(
    (category: TextStyleCategory) =>
      (property: keyof FontSettings, value: string | number) => {
        setFontSettings(prev => ({
          ...prev,
          [category]: {
            ...prev[category],
            [property]: value
          }
        }))
      },
    []
  )

  // Utility functions
  const isEditing = useCallback(
    (category: TextStyleCategory) => editingCategory === category,
    [editingCategory]
  )

  const getFontSettings = useCallback(
    (category: TextStyleCategory) => fontSettings[category],
    [fontSettings]
  )

  const resetSettings = useCallback(() => {
    setFontSettings(originalSettings)
    setEditingCategory(null)
  }, [originalSettings])

  // Check if there are unsaved changes
  const hasUnsavedChanges =
    JSON.stringify(fontSettings) !== JSON.stringify(originalSettings)

  return {
    editingCategory,
    fontSettings,
    loading,

    handleEdit,
    handleCancel,
    handleSave,
    updateFontSetting,

    isEditing,
    getFontSettings,
    resetSettings,
    hasUnsavedChanges
  }
}
