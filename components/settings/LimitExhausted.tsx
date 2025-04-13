import Image from 'next/image'
import React from 'react'

const LimitExhausted = ({
  title,
  description
}: {
  title: string
  description: string
}) => {
  return (
    <div className='space-y-3 bg-[#FFFBE6] p-6 rounded-sm md:rounded-md'>
      <div className='flex items-center space-x-2'>
        <Image
          src='/images/info-triangle.svg'
          alt='Warning'
          width={25}
          height={25}
          className='flex-shrink-0'
        />

        <div className='font-medium text-[#673800]'>{title}</div>
      </div>
      <div className='pl-8 text-sm'>{description}</div>
    </div>
  )
}

export default LimitExhausted
