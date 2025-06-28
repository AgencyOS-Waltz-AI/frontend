import React from 'react'
import Image from 'next/image'

interface ImageQuality {
  id: string
  label: string
  credits: string
}

interface AspectRatio {
  id: string
  label: string
  value: string
  w: number
  h: number
}

interface SettingsModalProps {
  qualities: ImageQuality[]
  aspectRatios: AspectRatio[]
  selectedQuality: string
  selectedAspectRatio: string
  imageCount: number
  onQualityChange: (quality: 'super' | 'ultra') => void
  onAspectRatioChange: (ratio: string) => void
  onImageCountChange: (count: number) => void
  onClose: () => void
}

export default function SettingsModal({
  qualities,
  aspectRatios,
  selectedQuality,
  selectedAspectRatio,
  imageCount,
  onQualityChange,
  onAspectRatioChange,
  onImageCountChange,
  onClose
}: SettingsModalProps) {
  return (
    <div className='mb-2 rounded-[20px] border border-gray-500 bg-gray-800 p-4'>
      <div className='mb-4 flex items-center justify-between'>
        <h2 className=' font-semibold text-gray-40'>
          Generations Setting
        </h2>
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
          {/* Image Quality */}
          <div className='flex flex-col gap-4'>
            <div>
              <h3 className='mb-1 text-[14px] font-semibold text-white'>
                Image quality
              </h3>
              <p className='text-sm font-normal text-gray-40'>
                Choose the quality of outcome image.
              </p>
            </div>
            <div className='flex gap-2'>
              {qualities.map(quality => (
                <div
                  key={quality.id}
                  onClick={() => onQualityChange(quality.id as 'super' | 'ultra')}
                  className={`flex h-16 w-[136px] cursor-pointer flex-col justify-center rounded-lg border ${selectedQuality === quality.id
                      ? 'border-[#FE6434] bg-primary-700'
                      : 'border-gray-500 bg-gray-800'
                    }`}
                >
                  <div className='flex flex-col items-start justify-center py-3 pl-2 pr-4'>
                    <div
                      className="text-sm font-semibold text-white "
                    >
                      {quality.label}
                    </div>
                    <div className='text-xs font-normal text-white'>
                      {quality.credits}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Aspect Ratio */}
          <div className='flex flex-col gap-4'>
            <div>
              <h3 className='mb-1 text-sm font-semibold text-white'>
                Aspect Ratio
              </h3>
              <p className='text-sm font-normal text-white'>
                Choose the appropriate aspect ratio.
              </p>
            </div>
            <div className='grid grid-cols-4 gap-2'>
              {aspectRatios.map((ratio, i) => (
                <div key={i} className='text-center'>
                  <button
                    key={ratio.id}
                    onClick={() => onAspectRatioChange(ratio.id)}
                    className={`flex h-[64px] w-full flex-col items-center justify-center rounded-lg border ${selectedAspectRatio === ratio.id
                        ? 'border-[#FE6434] bg-primary-700'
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
          </div>

          {/* Number of Images */}
          <div className='flex flex-col gap-4'>
            <div>
              <h3 className='mb-1 text-sm font-semibold text-white'>
                Number of images
              </h3>
              <p className='text-sm font-normal text-gray-40'>
                Choose the image count.
              </p>
            </div>
            <div className='flex gap-2'>
              {[1, 2, 3, 4].map(num => (
                <button
                  key={num}
                  onClick={() => onImageCountChange(num)}
                  className={`flex h-10 w-16 items-center justify-center text-white rounded-full border text-sm font-semibold ${imageCount === num
                      ? 'border-[#FE6434] text-white bg-primary-700 '
                      : 'border-gray-500 bg-gray-800'
                    }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
