'use client'

import { useState } from 'react'
import Button from '@/components/ui/Button'
import {
  DEFAULT_VALUES,
  FALLBACK_FONT_OPTIONS,
  FONT_FAMILY_OPTIONS,
  FONT_STYLE_OPTIONS,
  FONT_WEIGHT_OPTIONS
} from './constants'
import FontSelect from './font-select'
import { FontConfigFormProps } from './types'
import FieldWrapper from './field-wrapper'
import { Loader2 } from 'lucide-react'

export default function FontConfigForm({
  fontName,
  onSave,
  onCancel,
  currentFont,
  loading
}: FontConfigFormProps) {
  const [family, setFamily] = useState(
    currentFont?.family || DEFAULT_VALUES.family
  )
  const [weight, setWeight] = useState(
    currentFont?.weight || DEFAULT_VALUES.weight
  )
  const [style, setStyle] = useState(currentFont?.style || DEFAULT_VALUES.style)
  const [fallback, setFallback] = useState(
    currentFont?.fallback || DEFAULT_VALUES.fallback
  )

  const handleSave = () => {
    onSave({
      family,
      weight,
      style,
      fallback
    })
  }

  return (
    <div className='max-w-[600px] space-y-4'>
      <div className='py-2'>
        <p className='text-gray-900'>{fontName}</p>
      </div>

      <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
        <FieldWrapper label='Select Font Family'>
          <FontSelect
            value={family}
            onValueChange={setFamily}
            placeholder='Select font family'
            options={
              currentFont?.family
                ? [{ value: currentFont.family, label: currentFont.family }]
                : FONT_FAMILY_OPTIONS
            }
          />
        </FieldWrapper>

        <FieldWrapper label='Select Font Weight'>
          <FontSelect
            value={weight}
            onValueChange={setWeight}
            placeholder='Select font weight'
            options={
              currentFont?.weight
                ? [{ value: currentFont.weight, label: currentFont.weight }]
                : FONT_WEIGHT_OPTIONS
            }
          />
        </FieldWrapper>

        <FieldWrapper label='Select Font Style'>
          <FontSelect
            value={style}
            onValueChange={setStyle}
            placeholder='Select font style'
            options={
              currentFont?.style
                ? [{ value: currentFont.style, label: currentFont.style }]
                : FONT_STYLE_OPTIONS
            }
          />
        </FieldWrapper>
      </div>

      <FieldWrapper label='Select FallBack Font' className='pt-4'>
        <p className='mb-2 text-[14px] text-gray-600'>
          Define the fallback font to be used in case a user&apos;s web browser
          fails to load your custom fonts.
        </p>
        <FontSelect
          value={fallback}
          onValueChange={setFallback}
          placeholder='Select fallback font'
          options={FALLBACK_FONT_OPTIONS}
        />
      </FieldWrapper>

      <div className='flex justify-end gap-2 pt-4'>
        <Button
          onClick={onCancel}
          disabled={loading}
          className='float-right mt-6 rounded-full bg-gray-600 px-6 py-2 text-sm font-medium text-white shadow-md transition hover:bg-gray-700'
        >
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          disabled={loading}
          className='float-right mt-6 rounded-full bg-blue-600 px-6 py-2 text-sm font-medium text-white shadow-md transition hover:bg-blue-700'
        >
          {loading ? <Loader2 className='h-4 w-4 animate-spin' /> : 'Save'}
        </Button>
      </div>
    </div>
  )
}