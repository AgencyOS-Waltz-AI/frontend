import React from 'react'
import Link from 'next/link'

const WaltzJoin = () => {
  return (
    <div className='flex min-h-screen flex-col items-center justify-center bg-black px-4 py-16 text-white sm:py-24 lg:py-32'>
      <div className='mx-auto w-full max-w-5xl text-center'>
        {/* Heading - Responsive sizes for different screens */}
        <h1 className='mb-6 text-4xl font-bold sm:mb-8 sm:text-5xl md:mb-10 md:text-6xl lg:text-7xl'>
          Effortless. Intelligent, Unstoppable
        </h1>

        {/* Subheading - Responsive width and text size */}
        <p className='mx-auto mb-10 text-base text-gray-400 sm:mb-12 sm:text-lg md:mb-16 md:text-xl'>
          It&apos;s not just software, it&apos;s a revolution in automation. And
          it all starts with a simple text input.
        </p>

        {/* CTA Button - Centered for all screen sizes */}
        <div className='flex justify-center'>
          <Link
            href='#'
            className='inline-flex items-center gap-2 rounded-full bg-[#F94A29] px-7 py-3 text-base font-medium text-white transition-all hover:bg-opacity-90 sm:text-lg'
          >
            Try it Now
            <svg
              width='24'
              height='24'
              viewBox='0 0 24 24'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                d='M13.5 19L20.5 12L13.5 5'
                stroke='white'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
              <path
                d='M20.5 12H3.5'
                stroke='white'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default WaltzJoin