import Image from 'next/image'
import React from 'react'

export const NotFound = () => {
  return (
    <div
      className='flex flex-col items-center justify-center space-y-2 text-xl'
      role='status'
    >
      <div className=''>
        <Image
          src='/images/not-found.svg'
          alt='Empty no landing page exist'
          width={48}
          height={48}
          className='flex-shrink-0'
        />
      </div>
      <h1 className='my-3 text-center text-base font-bold'>
        Your landing page is live, but no visitors have arrived yet.
      </h1>
      <div className='text-sm text-[#646363]'>
        Check back later for updates!
      </div>
    </div>
  )
}
