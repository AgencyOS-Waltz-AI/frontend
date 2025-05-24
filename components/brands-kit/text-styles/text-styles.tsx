"use client"

import { useState } from "react"
import {
  FontFamilySelector,
  FontWeightSelector,
  FontSizeSelector,
  LetterSpacingInput,
  LineHeightInput,
  ActionButtons,
  EditButton,
} from "./text-style-fields"

type TextStyleCategory = "heading" | "subheading" | "body" | "buttons"

interface FontSettings {
  family: string
  weight: string
  size: number
  letterSpacing: number
  lineHeight: number
}

const FontSettingsForm = ({
  category,
  settings,
  updateSetting,
}: {
  category: TextStyleCategory
  settings: FontSettings
  updateSetting: (property: keyof FontSettings, value: string | number) => void
}) => {
  const handleSizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value)
    updateSetting("size", isNaN(value) ? 1 : value)
  }

  const handleLetterSpacingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value)
    updateSetting("letterSpacing", isNaN(value) ? 0 : value)
  }

  const handleLineHeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value)
    updateSetting("lineHeight", isNaN(value) ? 1 : value)
  }

  return (
    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      <FontFamilySelector value={settings.family} onChange={value => updateSetting("family", value)} />
      <FontWeightSelector value={settings.weight} onChange={value => updateSetting("weight", value)} />
      <FontSizeSelector
        value={settings.size}
        onIncrement={() => updateSetting("size", settings.size + 1)}
        onDecrement={() => settings.size > 1 && updateSetting("size", settings.size - 1)}
        onChange={handleSizeChange}
      />
      <LetterSpacingInput value={settings.letterSpacing} onChange={handleLetterSpacingChange} />
      <LineHeightInput value={settings.lineHeight} onChange={handleLineHeightChange} min={1} />
    </div>
  )
}

const TextStyleSection = ({
  category,
  title,
  fontSettings,
  editingCategory,
  onEdit,
  onCancel,
  onSave,
  updateFontSetting,
}: {
  category: TextStyleCategory
  title: string
  fontSettings: FontSettings
  editingCategory: TextStyleCategory | null
  onEdit: () => void
  onCancel: () => void
  onSave: () => void
  updateFontSetting: (property: keyof FontSettings, value: string | number) => void
}) => {
  const isEditing = editingCategory === category

  return (
    <div className="border-t pt-6">
      <div className="flex flex-row justify-between items-center">
        <h3 className={`font-bold ${category === "heading" ? "text-2xl" : "text-lg"} text-[#1D2126]`}>{title}</h3>
        {isEditing ? (
          <ActionButtons onCancel={onCancel} onSave={onSave} />
        ) : (
          <EditButton onClick={onEdit} />
        )}
      </div>
      {isEditing && (
        <FontSettingsForm category={category} settings={fontSettings} updateSetting={updateFontSetting} />
      )}
    </div>
  )
}

export function TextStyles() {
  const [editingCategory, setEditingCategory] = useState<TextStyleCategory | null>(null)
  const [fontSettings, setFontSettings] = useState<Record<TextStyleCategory, FontSettings>>({
    heading: {
      family: "Inter",
      weight: "Regular",
      size: 40,
      letterSpacing: 120,
      lineHeight: 48,
    },
    subheading: {
      family: "Inter",
      weight: "Regular",
      size: 24,
      letterSpacing: 100,
      lineHeight: 32,
    },
    body: {
      family: "Inter",
      weight: "Regular",
      size: 16,
      letterSpacing: 100,
      lineHeight: 24,
    },
    buttons: {
      family: "Inter",
      weight: "Medium",
      size: 14,
      letterSpacing: 100,
      lineHeight: 20,
    },
  })

  const handleEdit = (category: TextStyleCategory) => setEditingCategory(category)
  const handleCancel = () => setEditingCategory(null)
  const handleSave = () => setEditingCategory(null)

  const getUpdateFunction = (category: TextStyleCategory) => (property: keyof FontSettings, value: string | number) => {
    setFontSettings({
      ...fontSettings,
      [category]: {
        ...fontSettings[category],
        [property]: value,
      },
    })
  }

  return (
    <div>
      <div className="border rounded-lg overflow-hidden">
        <div className="p-6">
          <h2 className="text-lg font-semibold mb-2">Text Styles</h2>
          <p className="text-gray-600 mb-6 text-[14px]">
            Set up the default fonts of the maintext elements for all new pages.
          </p>
          <div className="space-y-6">
            <div className="flex flex-col gap-6">
              <TextStyleSection
                category="heading"
                title="Heading"
                fontSettings={fontSettings.heading}
                editingCategory={editingCategory}
                onEdit={() => handleEdit("heading")}
                onCancel={handleCancel}
                onSave={handleSave}
                updateFontSetting={getUpdateFunction("heading")}
              />
              <TextStyleSection
                category="subheading"
                title="Subheading"
                fontSettings={fontSettings.subheading}
                editingCategory={editingCategory}
                onEdit={() => handleEdit("subheading")}
                onCancel={handleCancel}
                onSave={handleSave}
                updateFontSetting={getUpdateFunction("subheading")}
              />
              <TextStyleSection
                category="body"
                title="Body"
                fontSettings={fontSettings.body}
                editingCategory={editingCategory}
                onEdit={() => handleEdit("body")}
                onCancel={handleCancel}
                onSave={handleSave}
                updateFontSetting={getUpdateFunction("body")}
              />
              <TextStyleSection
                category="buttons"
                title="Buttons"
                fontSettings={fontSettings.buttons}
                editingCategory={editingCategory}
                onEdit={() => handleEdit("buttons")}
                onCancel={handleCancel}
                onSave={handleSave}
                updateFontSetting={getUpdateFunction("buttons")}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
