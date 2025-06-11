// app/(main)/crm/journey-builder/_components/workFlow/EmptyCanvasState.tsx
import React from 'react'
import Image from 'next/image'

const EmptyCanvasState = () => {
  return (
    <div className='pointer-events-none absolute inset-0 mt-10 flex flex-col items-center justify-start'>
      {/* Container for blue area and slider with proper positioning */}
      <div className='relative mb-20 flex items-center justify-center'>
        {/* Blue dashed area with lightning icon */}
        <div className='flex h-[120px] w-[350px] items-center justify-center rounded-lg border-2 border-dashed border-[#4D7DF3] bg-[#EEF3FF]'>
          <svg
            width='16'
            height='20'
            viewBox='0 0 16 20'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
          >
            <path
              d='M9.7692 0H3L7.3846 7.71429H2L8.5385 20L10.6154 11.1429H16L9.7692 0Z'
              fill='#4D7DF3'
            />
          </svg>
        </div>

        {/* Slider component with shadow and rotation - positioned to overlap blue area */}
        <div
          className='absolute top-[90%] z-10'
          style={{
            transform: 'rotate(-13.317deg)',
            filter: 'drop-shadow(0px 2px 8px rgba(0, 0, 0, 0.08))'
          }}
        >
          <div className='flex h-[40px] w-[280px] items-center overflow-hidden rounded-[16px] border border-gray-200 bg-white'>
            {/* Red square on left */}
            <div className='ml-[10px] h-[25px] w-[25px] flex-shrink-0 rounded-[8px] bg-[#B52B55]'></div>

            {/* Gray track */}
            <div className='mx-3 h-[20px] flex-1 rounded-full bg-[#E5E7EB]'></div>

            {/* Dots on right side */}
            <div className='mr-4 flex-shrink-0'>
              <div className='space-y-1'>
                <div className='flex space-x-1'>
                  <div className='h-1 w-1 rounded-full bg-gray-400'></div>
                  <div className='h-1 w-1 rounded-full bg-gray-400'></div>
                </div>
                <div className='flex space-x-1'>
                  <div className='h-1 w-1 rounded-full bg-gray-400'></div>
                  <div className='h-1 w-1 rounded-full bg-gray-400'></div>
                </div>
                <div className='flex space-x-1'>
                  <div className='h-1 w-1 rounded-full bg-gray-400'></div>
                  <div className='h-1 w-1 rounded-full bg-gray-400'></div>
                </div>
              </div>
            </div>
          </div>

          {/* Hand cursor positioned precisely */}
          <div className='absolute right-0 top-0 translate-x-[-38px] translate-y-[26px]'>
            <Image
              src='/images/grabHand.svg'
              alt='Grab hand'
              width={28}
              height={28}
              style={{ filter: 'drop-shadow(0px 1px 3px rgba(0, 0, 0, 0.1))' }}
            />
          </div>
        </div>
      </div>

      {/* Text content with exact styling */}
      <h2 className='mb-2 text-[26px] font-bold tracking-tight text-gray-900'>
        Drop a trigger here to start building your journey
      </h2>

      <p className='max-w-[650px] text-center text-sm leading-relaxed text-gray-600'>
        Select a starting trigger from the side panel — any contacts who meet
        your criteria will enter the journey map and begin their path.
      </p>
    </div>
  )
}

export default EmptyCanvasState
