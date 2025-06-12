import React from 'react'
import * as Slider from '@radix-ui/react-slider'

interface ABSplitSettings {
  type: 'ab_split'
  splitRatio: {
    A: number
    B: number
  }
}

interface BodyProps {
  settings: ABSplitSettings
  handleSplitChange: (values: number[]) => void
}

const Body: React.FC<BodyProps> = ({ settings, handleSplitChange }) => {
  return (
    <div className='flex-1 overflow-y-auto p-6'>
      <div className='space-y-6'>
        <p className='text-base text-gray-600'>
          Randomly split your contacts into two branches for testing different
          pathways.
        </p>

        <div className='space-y-8'>
          {/* Split Percentage Display */}
          <div className='flex justify-between'>
            <div className='flex items-center gap-2'>
              <div className='flex h-10 w-10 items-center justify-center rounded bg-blue-50 text-lg font-semibold'>
                A
              </div>
              <span className='text-lg'>{settings.splitRatio.A}%</span>
            </div>
            <div className='flex items-center gap-2'>
              <span className='text-lg'>{settings.splitRatio.B}%</span>
              <div className='flex h-10 w-10 items-center justify-center rounded bg-blue-50 text-lg font-semibold'>
                B
              </div>
            </div>
          </div>

          {/* Slider */}
          <div className='px-4'>
            <Slider.Root
              className='relative flex h-5 w-full touch-none items-center'
              value={[settings.splitRatio.A]}
              onValueChange={handleSplitChange}
              min={0}
              max={100}
              step={1}
            >
              <Slider.Track className='relative h-2 w-full grow rounded-full bg-blue-600'>
                <Slider.Range className='absolute h-full rounded-full bg-blue-600' />
              </Slider.Track>
              <Slider.Thumb
                className='block h-5 w-5 rounded-full border-2 border-blue-600 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2'
                aria-label='Split percentage'
              />
            </Slider.Root>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Body
