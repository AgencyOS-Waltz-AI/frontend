export type TextStyleCategory = 'heading' | 'subheading' | 'body' | 'buttons'

export interface FontSettings {
  family: string
  weight: string
  size: number
  letterSpacing: number
  lineHeight: number
}

export interface UseTextStylesReturn {
  editingCategory: TextStyleCategory | null
  fontSettings: Record<TextStyleCategory, FontSettings>

  loading: boolean

  handleEdit: (category: TextStyleCategory) => void
  handleCancel: () => void
  handleSave: (data: FontSettings, category: TextStyleCategory) => void
  updateFontSetting: (
    category: TextStyleCategory
  ) => (property: keyof FontSettings, value: string | number) => void

  isEditing: (category: TextStyleCategory) => boolean
  getFontSettings: (category: TextStyleCategory) => FontSettings
  resetSettings: () => void
  hasUnsavedChanges: boolean
}
