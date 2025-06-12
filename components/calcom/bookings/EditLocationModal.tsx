import React, { useState } from 'react'
import Button from '@/components/ui/Button'
import GoogleMeetIcon from '@/components/icons/GoogleMeetIcon'
import ZoomVideoIcon from '@/components/icons/ZoomVideoIcon'
import { IEditLocationModalProps } from '../types/booking'

const LOCATIONS = [
  {
    value: 'google-meet',
    label: 'Google Meet',
    icon: <GoogleMeetIcon className='mr-2 inline h-5 w-5' />
  },
  {
    value: 'zoom',
    label: 'Zoom',
    icon: <ZoomVideoIcon className='mr-2 inline h-5 w-5' />
  }
]

const EditLocationModal = ({
  open,
  currentLocation,
  onClose,
  onSubmit
}: IEditLocationModalProps) => {
  const [selected, setSelected] = useState('')
  const [dropdown, setDropdown] = useState(false)
  if (!open) return null
  return (
    <div className='fixed inset-0 z-50 flex items-start justify-center bg-black/20 pt-12'>
      <div className='relative w-[480px] max-w-lg rounded-2xl bg-white p-6 shadow-xl'>
        <button
          onClick={onClose}
          className='absolute right-4 top-4 text-xl text-gray-400 hover:text-gray-600'
        >
          ×
        </button>
        <div className='mb-1 text-lg font-semibold'>Edit location</div>
        <div className='mb-1 mt-4 text-xs text-gray-400'>CURRENT LOCATION</div>
        <div className='mb-4 text-base font-medium'>{currentLocation}</div>
        <div className='relative mb-6'>
          <button
            type='button'
            className={`flex w-full items-center justify-between rounded-xl border-2 px-3 py-2 text-left text-base ${dropdown ? 'border-orange-400' : 'border-gray-200'} focus:border-orange-500`}
            onClick={() => setDropdown(v => !v)}
          >
            <span className='flex items-center'>
              {selected
                ? LOCATIONS.find(l => l.value === selected)?.icon
                : null}
              {selected
                ? LOCATIONS.find(l => l.value === selected)?.label
                : 'Select'}
            </span>
            <svg
              className='ml-2 h-4 w-4 text-gray-400'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M19 9l-7 7-7-7'
              />
            </svg>
          </button>
          {dropdown && (
            <div className='absolute left-0 right-0 z-10 mt-1 rounded-xl border border-gray-200 bg-white shadow'>
              {LOCATIONS.map(loc => (
                <div
                  key={loc.value}
                  className='flex cursor-pointer items-center px-4 py-2 hover:bg-gray-100'
                  onClick={() => {
                    setSelected(loc.value)
                    setDropdown(false)
                  }}
                >
                  {loc.icon}
                  <span>{loc.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className='mt-6 flex items-center justify-end gap-4'>
          <Button
            type='button'
            variant='clear'
            className='font-medium'
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            type='button'
            className='rounded-full bg-orange-500 px-6 py-2 font-semibold text-white'
            onClick={() => {
              if (selected) {
                onSubmit(selected)
                onClose()
              }
            }}
          >
            Update
          </Button>
        </div>
      </div>
    </div>
  )
}

export default EditLocationModal
