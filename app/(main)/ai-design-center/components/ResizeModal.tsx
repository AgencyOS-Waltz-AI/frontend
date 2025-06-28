import React from 'react'
import Image from 'next/image'

interface AspectRatio {
  id: string
  label: string
  value: string
  w: number
  h: number
}

interface SettingsModalProps {
  aspectRatios: AspectRatio[]
  onSelectResizeValue: (value: AspectRatio) => void
  selectedQuality: string
  selectedAspectRatio: string
  imageCount: number
  onQualityChange: (quality: 'super' | 'ultra') => void
  onAspectRatioChange: (ratio: string) => void
  onImageCountChange: (count: number) => void
  onClose: () => void
  onApplyCrop: () => void
  onCancelCrop: () => void
}

export default function ResizeModal({
  aspectRatios,
  onSelectResizeValue,
  selectedQuality,
  selectedAspectRatio,
  imageCount,
  onQualityChange,
  onAspectRatioChange,
  onImageCountChange,
  onClose,
  onApplyCrop,
  onCancelCrop
}: SettingsModalProps) {
  return (
    <div className='mb-2 rounded-[20px] border border-gray-500 bg-gray-800 p-4'>
      <div className='mb-4 flex items-center justify-between'>
        <h2 className='text-gray-40 font-semibold'>Resize Image</h2>
        <button onClick={onClose} className='text-gray-400 hover:text-white'>
          <Image
            src='/images/cross.svg'
            alt='Close'
            width={24}
            height={24}
            className='cursor-pointer'
          />
        </button>
      </div>{' '}
      <div className='max-h-[300px] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>
        <div className='flex flex-col gap-6'>
          {/* Aspect Ratio */}
          <div className='flex flex-col gap-4'>
            <div>
              <p className='text-sm font-normal text-white'>
                Choose the appropriate aspect ratio.
              </p>
            </div>
            <div className='grid grid-cols-4 gap-2'>
              {aspectRatios.map((ratio, i) => (
                <div key={i} className='text-center'>
                  <button
                    key={ratio.id}
                    onClick={() => {
                      onSelectResizeValue(ratio)
                      onAspectRatioChange(ratio.id)
                    }}
                    className={`flex h-[64px] w-full flex-col items-center justify-center rounded-lg border ${selectedAspectRatio === ratio.id
                        ? 'bg-primary-700 border-[#FE6434]'
                        : 'border-gray-500 bg-gray-800'
                      }`}
                  >
                    <div className='flex items-center justify-center'>
                      <div
                        style={{
                          width: `${ratio.w}px`,
                          height: `${ratio.h}px`
                        }}
                        className={`rounded ${selectedAspectRatio === ratio.id
                            ? 'bg-white'
                            : 'bg-gray-900'
                          }`}
                      ></div>
                    </div>
                  </button>
                  <span className='text-sm text-white'>{ratio.label}</span>
                </div>
              ))}
            </div>
          </div >
    <div className='mt-5 flex justify-end space-x-4'>
      <button className='text-gray-0 rounded-2xl bg-gray-900 px-4 py-2 text-sm font-medium hover:bg-gray-900' onClick={() => {
        onCancelCrop()
        onClose()
      }}>
        Cancel
      </button>

      <button className='bg-primary-500 flex items-center gap-1 rounded-2xl px-4 py-2 text-sm font-medium text-white' onClick={() => {
        onApplyCrop()
        onClose()
      }}>
        Apply
      </button>
    </div>
        </div >
      </div >
    </div >
  )
}
