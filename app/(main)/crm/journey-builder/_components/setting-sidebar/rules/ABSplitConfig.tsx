import React, { useState } from 'react'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { X } from 'lucide-react'
import * as Slider from '@radix-ui/react-slider'

interface ABSplitSettings {
  type: 'ab_split'
  splitPercentage: number
}

interface ABSplitConfigProps {
  nodeId: string
  initialSettings?: ABSplitSettings
  onClose: () => void
}

export const ABSplitConfig: React.FC<ABSplitConfigProps> = ({
  nodeId,
  initialSettings,
  onClose
}) => {
  const { updateNodeSettings } = useJourney()
  const [settings, setSettings] = useState<ABSplitSettings>(
    initialSettings || {
      type: 'ab_split',
      splitPercentage: 50
    }
  )

  const handleSplitChange = (values: number[]) => {
    const newSettings = {
      ...settings,
      splitPercentage: values[0]
    }
    setSettings(newSettings)
    updateNodeSettings(nodeId, {
      nodeId,
      actionType: 'ab_split',
      splitPercentage: newSettings.splitPercentage
    })
  }

  return (
    <div className='flex h-full flex-col'>
      {/* Header */}
      <div className='border-b p-4'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <div className='flex h-12 w-12 items-center justify-center rounded-full bg-orange-100'>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z"
                  stroke="#EA580C"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8.5 12H14.5"
                  stroke="#EA580C"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 15V9"
                  stroke="#EA580C"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <h2 className='text-xl font-medium text-gray-900'>
                A/B Split
              </h2>
              <p className='text-sm text-gray-500'>Step ID #{nodeId}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className='rounded-full bg-gray-100 p-2 hover:bg-gray-200'
          >
            <X className='h-5 w-5 text-gray-500' />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className='flex-1 overflow-y-auto p-6'>
        <div className='space-y-6'>
          <p className='text-base text-gray-600'>
            Randomly split your contacts into two branches for testing different pathways.
          </p>

          <div className='space-y-8'>
            {/* Split Percentage Display */}
            <div className='flex justify-between'>
              <div className='flex items-center gap-2'>
                <div className='flex h-10 w-10 items-center justify-center rounded bg-blue-50 text-lg font-semibold'>
                  A
                </div>
                <span className='text-lg'>{settings.splitPercentage}%</span>
              </div>
              <div className='flex items-center gap-2'>
                <span className='text-lg'>{100 - settings.splitPercentage}%</span>
                <div className='flex h-10 w-10 items-center justify-center rounded bg-blue-50 text-lg font-semibold'>
                  B
                </div>
              </div>
            </div>

            {/* Slider */}
            <div className='px-4'>
              <Slider.Root
                className='relative flex h-5 w-full touch-none items-center'
                value={[settings.splitPercentage]}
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
                  aria-label="Split percentage"
                />
              </Slider.Root>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className='border-t bg-white p-4'>
        <div className='flex justify-end gap-3'>
          <button
            onClick={onClose}
            className='rounded-md px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100'
          >
            Cancel
          </button>
          <button
            onClick={onClose}
            className='rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700'
          >
            Save
          </button>
        </div>
      </div>
    </div>
  )
}