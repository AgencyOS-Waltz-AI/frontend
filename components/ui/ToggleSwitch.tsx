'use client'

import React, { useState } from 'react'

interface ToggleSwitchProps {
  firstOption: string
  secondOption: string
  onChange: (value: boolean) => void
  value: boolean
  disabled?: boolean
}

const ToggleSwitch = ({
  firstOption,
  secondOption,
  onChange,
  value,
  disabled = false
}: ToggleSwitchProps) => {
  const [isFirstOptionSelected, setIsFirstOptionSelected] = useState(value)

  return (
    <div className='flex items-center space-x-4'>
      <div
        className={`${!isFirstOptionSelected ? 'text-black' : 'text-gray-700'}`}
      >
        {firstOption}
      </div>
      <div
        className='relative flex h-6 w-12 cursor-pointer items-center rounded-full bg-ui-plainBlue'
        onClick={() => {
          if (disabled) return
          setIsFirstOptionSelected(!isFirstOptionSelected)
          onChange(!isFirstOptionSelected)
        }}
      >
        <div
          className={`h-5 w-5 transform rounded-full bg-white shadow-md transition-transform duration-300 ${
            isFirstOptionSelected ? 'translate-x-[2px]' : 'translate-x-[26px]'
          }`}
        ></div>
      </div>
      <div
        className={`${isFirstOptionSelected ? 'text-black' : 'text-gray-700'}`}
      >
        {secondOption}
      </div>
    </div>
  )
}

export default ToggleSwitch
