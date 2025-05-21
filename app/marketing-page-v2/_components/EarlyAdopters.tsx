import React from 'react'
import Image from 'next/image'
const EarlyAdopters = () => {
  return (
    <div className='flex min-h-screen flex-col items-center justify-center bg-black text-white'>
      <div className='w-full max-w-7xl px-4 py-8 md:px-6 md:py-16 lg:px-8 lg:py-24 mx-auto'>
        <div className='flex flex-col items-center gap-8 lg:flex-row lg:gap-16'>
          {/* Text content */}
          <div className='w-full space-y-4 md:space-y-6 lg:w-1/2'>
            <h1 className='text-3xl font-bold md:text-4xl lg:text-5xl'>
              Early Adopters
              <br />
              Get More for Less
            </h1>
            <p className='text-sm text-gray-300 md:text-base'>
              Join the Waltz AI Beta and help shape the future. Early adopters
              get exclusive access and a powerful edge.
            </p>
            <div className='pt-2 md:pt-4'>
              <h2 className='text-2xl font-bold md:text-3xl lg:text-4xl'>
                Get Full Access for Just{' '}
                <span className='text-[#F94A29]'>$9.99/month</span>
                <span className='whitespace-nowrap'> — for 3 Months</span>
              </h2>
              <p className='mt-1 text-gray-400'>(Normally $49.99/month)</p>
              <p className='mt-4 text-sm text-gray-300 md:text-base'>
                After 3 months, stay on at $49.99/month or unsubscribe with no
                strings attached. You&apos;re in control.
              </p>
            </div>
          </div>
          {/* Image */}
          <div className='relative w-full lg:w-1/2'>
            <Image
              src='/images/detail.avif'
              alt='Waltz AI Interface'
              width={700}
              height={600}
              className='h-auto w-full object-contain'
              priority
            />
          </div>
        </div>
      </div>
    </div>
  )
}
export default EarlyAdopters;