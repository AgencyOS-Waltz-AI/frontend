'use client'

import { useState, useEffect } from 'react'
import { ColorPicker } from './color-picker'
import { ColorCircle } from './color-circle'
import { Plus } from 'lucide-react'
import { useBrandKit } from '@/context/brands-kit/brandskit-context'
import { updateBrandRepository } from '@/lib/brand-repo-services'

type ColorType = 'primary' | 'secondary'

interface ColorSelectorProps {
  initialColors?: {
    primary?: string[]
    secondary?: string[]
  } | null
}

export function ColorSelector({ initialColors }: ColorSelectorProps) {
  const [primaryColors, setPrimaryColors] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [secondaryColors, setSecondaryColors] = useState<string[]>([])
  const [isPickerOpen, setIsPickerOpen] = useState(false)
  const [activeColorType, setActiveColorType] = useState<ColorType>('primary')

  const { repository, brandKitId } = useBrandKit()
  console.log({ primaryColors, secondaryColors, repository, brandKitId })

  useEffect(() => {
    // set colors only if the primary and secondary is an array os string 
    if (repository) {
      if (Array.isArray(repository.styleAssets?.colors?.primary)) {
        setPrimaryColors(repository.styleAssets?.colors.primary)
      } else {
        setPrimaryColors([])
      }
      if (Array.isArray(repository.styleAssets?.colors?.secondary)) {
        setSecondaryColors(repository.styleAssets?.colors.secondary)
      } else {
        setSecondaryColors([])
      }
    }
  }, [repository])

  const handleAddColor = (colorType: ColorType) => {
    if (
      (colorType === 'primary' && primaryColors?.length >= 5) ||
      (colorType === 'secondary' && secondaryColors?.length >= 5)
    ) {
      return
    }

    setActiveColorType(colorType)
    setIsPickerOpen(true)
  }

  const handleColorSelect = async (color: string) => {
    setLoading(true)
    try {
      if (activeColorType === 'primary') {
        const response = await updateBrandRepository(brandKitId ?? '', {
          colors: {
            primary: [...primaryColors, color]
          }
        })
        setPrimaryColors(response?.styleAssets?.colors?.primary)
      } else {
        const response = await updateBrandRepository(brandKitId ?? '', {
          colors: {
            secondary: [...secondaryColors, color]
          }
        })
        setSecondaryColors(response?.styleAssets?.colors?.secondary)
      }
      setIsPickerOpen(false)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleRemoveColor = async(colorType: ColorType, index: number) => {
    setLoading(true)
    try {
      

      if (colorType === 'primary') {
        const response = await updateBrandRepository(brandKitId ?? '', {
          colors: {
            primary: primaryColors?.filter((_, i) => i !== index),
          }
        })
        setPrimaryColors(primaryColors?.filter((_, i) => i !== index))
      } else {
        const response = await updateBrandRepository(brandKitId ?? '', {
          colors: {
            secondary: secondaryColors?.filter((_, i) => i !== index),
          }
        })
        setSecondaryColors(response?.styleAssets?.colors?.secondary)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className='overflow-hidden rounded-lg border'>
        <div className='border-b p-4'>
          <h1 className='text-lg font-semibold'>Colors</h1>
        </div>

        <div className='border-b p-6'>
          <h2 className='mb-2 text-lg font-bold'>Primary Colors</h2>
          <p className='mb-4 text-[14px] text-gray-600'>
            Select up to 5 colors that will always be available for you to
            select when you are working on your pages.
          </p>

          <div className='flex flex-wrap items-center gap-4'>
            {primaryColors?.map((color, index) => (
              <ColorCircle
                key={`primary-${index}`}
                color={color}
                onRemove={() => handleRemoveColor('primary', index)}
                loading={loading}
              />
            ))}

            <div className='mt-4 flex flex-col items-center'>
              <button
                onClick={() => handleAddColor('primary')}
                className={`flex h-12 w-12 items-center justify-center rounded-[28px] border border-dashed border-gray-300 transition-colors ${primaryColors?.length >= 5 ? 'cursor-not-allowed opacity-50' : 'hover:border-gray-400'}`}
                aria-label='Add primary color'
                disabled={primaryColors?.length >= 5}
                tabIndex={primaryColors?.length >= 5 ? -1 : 0}
              >
                <Plus className='h-6 w-6 text-gray-500' />
              </button>
              <span
                className={`mt-1 text-xs ${primaryColors?.length >= 5 ? 'text-gray-400' : 'text-gray-600'}`}
              >
                Add New
              </span>
            </div>
          </div>
        </div>

        <div className='p-6'>
          <h2 className='mb-2 text-lg font-bold'>Secondary Colors</h2>
          <p className='mb-4 text-[14px] text-gray-600'>
            Select up to 5 colors that will always be available for you to
            select when you are working on your pages.
          </p>

          <div className='flex flex-wrap items-center gap-4'>
            {secondaryColors?.map((color, index) => (
              <ColorCircle
                key={`secondary-${index}`}
                color={color}
                onRemove={() => handleRemoveColor('secondary', index)}
                loading={loading}
              />
            ))}

            <div className='mt-4 flex flex-col items-center'>
              <button
                onClick={() => handleAddColor('secondary')}
                className={`flex h-12 w-12 items-center justify-center rounded-[28px] border border-dashed border-gray-300 transition-colors ${secondaryColors?.length >= 5 ? 'cursor-not-allowed opacity-50' : 'hover:border-gray-400'}`}
                aria-label='Add secondary color'
                disabled={secondaryColors?.length >= 5}
                tabIndex={secondaryColors?.length >= 5 ? -1 : 0}
              >
                <Plus className='h-6 w-6 text-gray-500' />
              </button>
              <span
                className={`mt-1 text-xs ${secondaryColors?.length >= 5 ? 'text-gray-400' : 'text-gray-600'}`}
              >
                Add New
              </span>
            </div>
          </div>
        </div>
      </div>

      {isPickerOpen && (
        <ColorPicker
          onSelect={handleColorSelect}
          loading={loading}
          onCancel={() => setIsPickerOpen(false)}
        />
      )}
    </div>
  )
}
