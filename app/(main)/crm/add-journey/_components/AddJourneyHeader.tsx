'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const AddJourneyHeader = () => {
  return (
    <nav className='h-[8vh] w-full border-b border-[#E2E8F0] bg-white'>
      <div className='mx-auto h-full'>
        <div className='flex h-full items-center px-4'>
          <div className='flex h-full items-center gap-3'>
            <Link href='/crm/journey' className='flex items-center'>
              <div className='flex items-center justify-center rounded-full border-2 border-[#EDEDED] px-2 py-2'>
                <Image
                  src={'/images/arrow-left-journey.svg'}
                  alt='Back Arrow'
                  width={60}
                  height={30}
                  className='h-[30px]'
                  priority
                />
              </div>
            </Link>

            <Image
              src={'/images/newLogo.svg'}
              alt='Waltz AI'
              width={60}
              height={30}
              className='h-[30px]'
              priority
            />

            <div className='mx-2 h-6 border-r border-[#A7A5A5]'></div>

            <span className='text-xl font-semibold'>Build journey</span>

            {/* <div className='mx-2 h-6 border-r border-[#A7A5A5]'></div> */}

            {/* <div className='flex items-center gap-4'>
              <button
                className={`hover:bg-gray-100'} rounded-md p-2 transition-colors`}
              >
                <Image
                  src='/images/Undo.svg'
                  alt='Undo'
                  width={24}
                  height={24}
                />
              </button>
              <button
                className={`rounded-md p-2 transition-colors`}
              >
                <Image
                  src='/images/Redo.svg'
                  alt='Redo'
                  width={24}
                  height={24}
                />
              </button>
            </div> */}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default AddJourneyHeader
