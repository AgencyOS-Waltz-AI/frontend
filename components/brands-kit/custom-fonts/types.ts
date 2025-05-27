export interface FieldWrapperProps {
  label: string
  children: React.ReactNode
  className?: string
}

export interface FontSelectProps {
  value: string
  onValueChange: (value: string) => void
  placeholder: string
  options: Array<{ value: string; label: string }>
}

export interface FontConfigFormProps {
  fontName: string
  onSave: (fontConfig: Omit<FontFile, 'id' | 'name' | 'file'>) => void
  onCancel: () => void
}

export type FontFile = {
  id: string
  name: string
  file: File | null
  url?: string
  family: string
  weight: string
  style: string
  fallback: string
}

export interface FontListProps {
  fonts: FontFile[]
  onEdit: (font: FontFile) => void
  onDelete: (id: string) => void
}
