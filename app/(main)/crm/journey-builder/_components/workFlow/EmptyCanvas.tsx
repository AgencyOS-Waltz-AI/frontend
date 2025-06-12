// app/(main)/crm/journey-builder/_components/workFlow/EmptyCanvasState.tsx
import React from 'react'
import Image from 'next/image'

const EmptyCanvasState = () => {
  return (
    <div className='pointer-events-none absolute inset-0 mt-[55px] flex flex-col items-center justify-start'>
      {/* Container for blue area and slider with proper positioning */}
      <div className='relative mb-20 flex items-center justify-center'>
        {/* Blue dashed area with lightning icon */}
        <div className='flex h-[91px] w-[219px] items-center justify-center rounded-lg border-2 border-dashed border-[#4D7DF3] bg-[#EEF3FF]'>
          <svg
            width='13'
            height='19'
            viewBox='0 0 13 19'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
          >
            <path
              d='M7.25021 1.61808C7.25021 0.299053 5.47207 -0.120711 4.88218 1.05907L0.191196 10.441C-0.224367 11.2722 0.380002 12.25 1.30923 12.25H5.75021V17.382C5.75021 18.701 7.52836 19.1208 8.11825 17.941L12.8092 8.55906C13.2248 7.72794 12.6204 6.75005 11.6912 6.75005H7.25021V1.61808Z'
              fill='#2E6CFF'
            />
          </svg>
        </div>

        {/* Slider component with shadow and rotation - positioned to overlap blue area */}
        <div
          className='absolute top-[80%] z-10'
          style={{
            transform: 'rotate(-13.317deg)',
            filter: 'drop-shadow(0px 2px 8px rgba(0, 0, 0, 0.08))'
          }}
        >
          <div className='mr-[100px] flex h-[28px] w-[214px] items-center overflow-hidden rounded-[8px] border border-[#212121] bg-white'>
            {/* Red square on left */}
            <div className='ml-[3px] h-[20px] w-[20px] flex-shrink-0 rounded-[4px] border border-[#212121] bg-[#B52B55]'></div>

            {/* Gray track */}
            <div className='ml-1 mr-4 flex h-[16px] w-[132px] rounded-full border border-[#212121] bg-[#D9D9D9]'></div>

            {/* Dots on right side */}
            <div className='ml-4 flex-shrink-0'>
              <div className='space-y-0.5'>
                <div className='flex space-x-0.5'>
                  <div className='h-1 w-1 rounded-full bg-[#5C6167]'></div>
                  <div className='h-1 w-1 rounded-full bg-[#5C6167]'></div>
                </div>
                <div className='flex space-x-0.5'>
                  <div className='h-1 w-1 rounded-full bg-[#5C6167]'></div>
                  <div className='h-1 w-1 rounded-full bg-[#5C6167]'></div>
                </div>
                <div className='flex space-x-0.5'>
                  <div className='h-1 w-1 rounded-full bg-[#5C6167]'></div>
                  <div className='h-1 w-1 rounded-full bg-[#5C6167]'></div>
                </div>
              </div>
            </div>
          </div>

          {/* Hand cursor positioned precisely */}
          <div className='absolute right-[90px] top-0 translate-x-[-38px] translate-y-[17px]'>
            <Image
              src='/images/grabHand.svg'
              alt='Grab hand'
              width={19}
              height={21}
              style={{ filter: 'drop-shadow(0px 1px 3px rgba(0, 0, 0, 0.1))' }}
            />
          </div>
        </div>
      </div>

      {/* Text content with exact styling */}
      <div className='mb-4 mt-4 flex h-[48px] w-[316px] flex-col items-center justify-center text-center'>
        <h2 className='mb-2 text-[20px] font-semibold tracking-tight text-gray-900'>
          Drop a trigger here to start building your journey
        </h2>
      </div>

      <div className='flex h-[54px] w-[316px] flex-col items-center justify-center'>
        <p className='text-center text-[12px] font-normal leading-relaxed text-gray-600'>
          Select a starting trigger from the side panel — any contacts who meet
          your criteria will enter the journey map and begin their path.
        </p>
      </div>
    </div>
  )
}

export default EmptyCanvasState
