'use client'

import { useState, useEffect, useRef } from 'react'
import FontUploader from './font-uploader'
import FontConfigForm from './font-config-form'
import CustomFontsHeader from './custom-fonts-header'
import { FontFile } from './types'
import opentype from 'opentype.js'
import { handleFontUpload } from './helper'
import { updateBrandRepository } from '@/lib/brand-repo-services'
import { useBrandKit } from '@/context/brands-kit/brandskit-context'
import { Loader2 } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

interface CustomFontsContainerProps {
  initialFonts?: FontFile[] | null
}

export default function CustomFontsContainer({
  initialFonts
}: CustomFontsContainerProps) {
  const [fonts, setFonts] = useState<FontFile[]>([])
  const [currentFont, setCurrentFont] = useState<FontFile | null>(null)
  const [isAddingNew, setIsAddingNew] = useState(false)
  const [loading, setLoading] = useState(false)
  const [deletingFontId, setDeletingFontId] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { toast } = useToast()

  const { brandKitId, repository, setRepository } = useBrandKit()

  const handleAddNew = () => {
    setIsAddingNew(true)
    setCurrentFont(null)
    fileInputRef.current?.click()
  }

  const handleFileSelected = (file: File) => {
    try {
      const reader = new FileReader()
      reader.onload = function (e) {
        try {
          const arrayBuffer = e.target?.result as ArrayBuffer
          const font = opentype.parse(arrayBuffer)

          // Extract font metadata
          const fontFamily = font.names.fontFamily?.en || 'Unknown'
          const fontSubfamily = font.names.fontSubfamily?.en || 'Unknown'
          const weight = font.tables.os2?.usWeightClass || 400
          const fsSelection = font.tables.os2?.fsSelection
          const isItalic = fsSelection & 0x01
          const style = isItalic ? 'Italic' : 'Normal'

          setCurrentFont({
            id: Date.now().toString(),
            name: file.name,
            family: fontFamily,
            weight: String(weight),
            style: style,
            fallback: 'Inter'
          })
          setIsAddingNew(true)
        } catch (err) {
          console.error('Font parse error:', err)
        }
      }
      reader.readAsArrayBuffer(file)
    } catch (err) {
      console.error('Font parse error:', err)
    }
  }

  const handleSaveFont = async (
    fontConfig: Omit<FontFile, 'id' | 'name' | 'file'>
  ) => {
    setLoading(true)
    if (currentFont) {
      const updatedFont = {
        ...currentFont,
        ...fontConfig
      }

      let payload = {}
      if (repository?.fontAssets) {
        payload = [...repository?.fontAssets?.fontConfigs, updatedFont]
      } else {
        payload = [updatedFont]
      }

      try {
        const response = await updateBrandRepository(
          brandKitId ?? '',
          {},
          undefined,
          undefined,
          { fontConfigs: payload }
        )
        if (response?.fontAssets?.fontConfigs) {
          setRepository(response)
          toast({
            title: 'Brand kit',
            description: 'Brand kit font added successfully!',
            variant: 'success'
          })
        }
      } catch (err) {
        console.error('Error updating font:', err)
      } finally {
        setLoading(false)
      }

      setCurrentFont(null)
      setIsAddingNew(false)
    }
  }

  const handleCancel = () => {
    setCurrentFont(null)
    setIsAddingNew(false)
  }

  const handleDeleteFont = async (fontId: string) => {
    setDeletingFontId(fontId)
    try {
      const response = await updateBrandRepository(
        brandKitId ?? '',
        {},
        undefined,
        undefined,
        {
          fontConfigs: (
            repository?.fontAssets?.fontConfigs as FontFile[]
          )?.filter(font => font.id !== fontId)
        }
      )
      if (response?.fontAssets?.fontConfigs) {
        setRepository(response)
      }
    } catch (err) {
      console.error('Error deleting font:', err)
    } finally {
      setDeletingFontId(null)
    }
  }

  return (
    <div className='w-full overflow-hidden rounded-xl border border-gray-100 bg-white'>
      <CustomFontsHeader
        fileInputRef={fileInputRef}
        onFileSelected={handleFileSelected}
      />

      {/* Existing fonts display */}
      {repository?.fontAssets?.fontConfigs?.length > 0 && (
        <div className='p-6'>
          <h3 className='mb-4 text-lg font-medium text-gray-900'>
            Your Custom Fonts
          </h3>
          <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
            {(repository?.fontAssets?.fontConfigs as FontFile[])?.map(font => (
              <div
                key={font.id}
                className='flex items-center justify-between rounded-lg border border-gray-200 p-3'
              >
                <div>
                  <p className='font-medium'>{font.name}</p>
                  <p className='text-sm text-gray-500'>
                    {font.family} · {font.weight} · {font.style}
                  </p>
                </div>
                {/* <button
                  onClick={() => handleDeleteFont(font.id)}
                  className='text-sm text-red-500 hover:text-red-700'
                >
                  {deletingFontId === font.id ? (
                    <Loader2 className='h-4 w-4 animate-spin' />
                  ) : (
                    'Delete'
                  )}
                </button> */}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className='flex flex-col gap-0'>
        <div className='px-6 pb-2 pt-6'>
          <h2 className='mb-1 text-lg font-bold text-gray-900'>
            Upload Custom fonts file
          </h2>
          <p className='font-regular text-sm text-gray-600'>
            Add custom fonts to your font list. For maximum browser support,
            upload in TTF, OTF and WOFF formats.
          </p>
        </div>
      </div>
      <div className='p-6 pt-2'>
        {currentFont ? (
          <FontConfigForm
            fontName={currentFont.name}
            onSave={handleSaveFont}
            onCancel={handleCancel}
            currentFont={currentFont}
            loading={loading}
          />
        ) : (
          <FontUploader
            onFileSelected={handleFileSelected}
            onCancel={handleCancel}
            fileInputRefGlobal={fileInputRef}
          />
        )}
      </div>
    </div>
  )
}
