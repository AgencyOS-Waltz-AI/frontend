'use client'

import { useState } from 'react'
import FontUploader from './font-uploader'
import FontConfigForm from './font-config-form'
import CustomFontsHeader from './custom-fonts-header'
import { FontFile } from './types'

export default function CustomFontsContainer() {
  const [fonts, setFonts] = useState<FontFile[]>([])
  const [currentFont, setCurrentFont] = useState<FontFile | null>(null)
  const [isAddingNew, setIsAddingNew] = useState(false)

  const handleAddNew = () => {
    setIsAddingNew(true)
    setCurrentFont(null)
  }

  const handleFileSelected = (file: File) => {
    setCurrentFont({
      id: Date.now().toString(),
      name: file.name,
      file: file,
      family: 'Inter',
      weight: 'Inter',
      style: 'Normal',
      fallback: 'Inter'
    })
  }

  const handleSaveFont = (
    fontConfig: Omit<FontFile, 'id' | 'name' | 'file'>
  ) => {
    if (currentFont) {
      const updatedFont = {
        ...currentFont,
        ...fontConfig
      }

      setFonts([...fonts, updatedFont])
      setCurrentFont(null)
      setIsAddingNew(false)
    }
  }

  const handleCancel = () => {
    setCurrentFont(null)
    setIsAddingNew(false)
  }

  return (
    <div className='w-full overflow-hidden rounded-xl border border-[#EAECF2] bg-white'>
      <CustomFontsHeader onAddNew={handleAddNew} />
      <div className='flex flex-col gap-0'>
        <div className='px-6 pb-2 pt-6'>
          <h2 className='mb-1 text-[18px] font-bold leading-[28px] text-[#1D2126]'>
            Upload Custom fonts file
          </h2>
          <p className='text-[14px] text-gray-600'>
            Add custom fonts to your font list. For maximum browser support,
            upload in TTF, OTF, EOT and WOFF formats.
          </p>
        </div>
      </div>
      <div className='p-6 pt-2'>
        {currentFont ? (
          <FontConfigForm
            fontName={currentFont.name}
            onSave={handleSaveFont}
            onCancel={handleCancel}
          />
        ) : (
          <FontUploader
            onFileSelected={handleFileSelected}
            onCancel={handleCancel}
          />
        )}
      </div>
    </div>
  )
}
