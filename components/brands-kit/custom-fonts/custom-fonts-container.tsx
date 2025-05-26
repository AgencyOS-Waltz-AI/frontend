'use client'

import { useState, useEffect } from 'react'
import FontUploader from './font-uploader'
import FontConfigForm from './font-config-form'
import CustomFontsHeader from './custom-fonts-header'
import { FontFile } from './types'

interface CustomFontsContainerProps {
  initialFonts?: FontFile[] | null;
}

export default function CustomFontsContainer({ initialFonts }: CustomFontsContainerProps) {
  const [fonts, setFonts] = useState<FontFile[]>([])
  const [currentFont, setCurrentFont] = useState<FontFile | null>(null)
  const [isAddingNew, setIsAddingNew] = useState(false)

  // Initialize with data from props if available
  useEffect(() => {
    if (initialFonts && Array.isArray(initialFonts) && initialFonts.length > 0) {
      // Convert any server format to client format if needed
      const formattedFonts = initialFonts.map(font => {
        // Ensure each font has an id
        return {
          ...font,
          id: font.id || Date.now().toString()
        };
      });
      
      setFonts(formattedFonts);
    }
  }, [initialFonts]);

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

  // Function to delete an existing font
  const handleDeleteFont = (fontId: string) => {
    setFonts(fonts.filter(font => font.id !== fontId));
  }

  return (
    <div className='w-full overflow-hidden rounded-xl border border-[#EAECF2] bg-white'>
      <CustomFontsHeader onAddNew={handleAddNew} />
      
      {/* Existing fonts display */}
      {fonts.length > 0 && (
        <div className='border-b p-6'>
          <h3 className='mb-4 text-[16px] font-medium'>Your Custom Fonts</h3>
          <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
            {fonts.map(font => (
              <div 
                key={font.id}
                className='flex items-center justify-between rounded-lg border border-gray-200 p-3'
              >
                <div>
                  <p className='font-medium'>{font.name}</p>
                  <p className='text-sm text-gray-500'>{font.family} · {font.weight} · {font.style}</p>
                </div>
                <button 
                  onClick={() => handleDeleteFont(font.id)}
                  className='text-sm text-red-500 hover:text-red-700'
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
      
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