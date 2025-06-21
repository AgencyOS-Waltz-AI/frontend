import {
  SelectContent,
  SelectValue,
  SelectTrigger,
  SelectItem
} from '@/components/ui/select'

import { Select } from '@/components/ui/select'
import { FONT_OPTIONS } from '../constants'
import { useBrandKit } from '@/context/brands-kit/brandskit-context'
import { useEffect, useState } from 'react'
import { FontFile } from '../../custom-fonts/types'

const FontFamilySelector = ({
  value,
  onChange
}: {
  value: string
  onChange: (value: string) => void
}) => {
  const [fonts, setFonts] = useState<FontFile[]>([])
  const { repository } = useBrandKit()

  useEffect(() => {
    if (repository?.fontAssets?.fontConfigs) {
      setFonts(repository?.fontAssets?.fontConfigs)
    }
  }, [repository])

  return (
    <div>
      <label className='mb-1 block text-xs font-semibold text-gray-700'>
        Font Family
      </label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className='focus:ring-primary-100 focus:border-0 h-8 rounded-lg border border-gray-300 text-sm focus:ring-2'>
          <SelectValue placeholder='Select font' />
        </SelectTrigger>
        <SelectContent className='max-h-80 min-w-[260px]'>
          <div className='px-3 py-2'>
            <div className='relative'>
              <span className='pointer-events-none absolute left-3 mt-[-4px] flex h-full items-center text-gray-400'>
                <svg
                  width='16'
                  height='16'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  className='lucide lucide-search'
                  viewBox='0 0 24 24'
                >
                  <circle cx='11' cy='11' r='8' />
                  <path d='m21 21-4.3-4.3' />
                </svg>
              </span>
              <input
                className='focus:ring-primary-500 mb-2 w-full rounded-full border border-gray-200 bg-gray-50 py-2 pl-9 pr-2 text-xs transition placeholder:text-gray-400 focus:outline-none focus:ring-2'
                placeholder='Search by fonts'
              />
            </div>
          </div>
          <div className='mb-1 border-b border-gray-100' />
          <div className='px-3 py-1 text-xs font-semibold text-gray-400'>
            Uploaded Fonts
          </div>
          {fonts.map(font => (
            <SelectItem key={font.id} value={font.family}>
              {font.family}
            </SelectItem>
          ))}
          {FONT_OPTIONS.map((group, idx) => (
            <div key={group.label}>
              <div className='px-3 py-1 text-xs font-semibold text-gray-400'>
                {group.label}
              </div>
              {group.options.map(opt => (
                <SelectItem
                  key={opt.value}
                  value={opt.value}
                  defaultValue='Instrument Sans'
                  className='flex items-center px-3 py-2 text-[15px]'
                  style={{
                    fontFamily: opt.fontFamily,
                    fontWeight: opt.fontWeight || 'normal',
                    fontSize: opt.value === 'NOTABLE' ? '1.1em' : undefined,
                    letterSpacing:
                      opt.value === 'NOTABLE' ? '0.04em' : undefined
                  }}
                >
                  {opt.label}
                </SelectItem>
              ))}
              {idx !== FONT_OPTIONS.length - 1 && (
                <div className='my-1 border-b border-gray-100' />
              )}
            </div>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

export default FontFamilySelector
