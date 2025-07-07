"use client"
import React from 'react'
import {
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogClose
} from "@/components/ui/dialog"
const CreditDetailsPopup = () => {
  const creditItems = [
    {
      title: 'Page generation with Walter',
      description:
        'Create fully generated pages tailored to your specifications. Ideal for building content-rich landing pages or emails.',
      cost: '30-80 credits',
      showIcon: true
    },
    {
      title: 'Image generation with Walter',
      description:
        'Create fully generated pages tailored to your specifications. Ideal for building content-rich landing pages or emails.',
      cost: '1 credit per image'
    },
    {
      title: 'AI image editing',
      description: 'Edit existing images to enhance or modify them.',
      cost: '15 credits'
    },
    {
      title: 'AI object removal',
      description:
        'Remove unwanted objects from images seamlessly. Great for cleaning up photos or eliminating distractions.',
      cost: '1 credit'
    },
    {
      title: 'Emails',
      description:
        'Each email costs 0.04 credits, and your total cost automatically rounds to the nearest whole number (no partial credits!).',
      cost: '0.04 credit per email'
    }
  ]
  return (
    <div>
        <DialogHeader>
          <DialogTitle className='flex items-center justify-between text-[18px] font-semibold text-heading-black lg:text-[20px] mb-1'>
            What can credits buy?
            <DialogClose asChild>
            <button
              className='flex w-[28px] h-[28px] cursor-pointer items-center justify-center rounded-full bg-[#F4F5F6] outline-none border-none'
              aria-label="Close dialog"
            >
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='24'
                height='24'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
                className='lucide lucide-x text-[#5C6167] md:w-[24px] md:h-[24px] w-[20px] h-[20px]'
              >
                <path d='M18 6 6 18' />
                <path d='m6 6 12 12' />
              </svg>
            </button>
            </DialogClose>
          </DialogTitle>
          <DialogDescription>
            <p className='md:text-[14px] text-[12px] font-normal text-[#5C6167] max-w-[350px] md:max-w-full text-start'>
              Spend your credits on any feature you like. Each action has its own cost.
            </p>
            {creditItems.map((item, index) => (
              <div
                key={index}
                className={`content-one mt-[16px] flex w-full justify-between ${index !== creditItems.length - 1 ? 'border-b-[1px] border-[#E3E5E8]' : ''} py-[8px]`}
              >
                <div className='flex flex-col'>
                  <div className='flex items-center gap-3'>
                    <h3 className='text-[14px] font-medium text-[#000000]'>
                      {item.title}
                    </h3>
                    {item.showIcon && (
                      <span className='icon'>
                        <svg
                          xmlns='http://www.w3.org/2000/svg'
                          width='16.67'
                          height='16.67'
                          viewBox='0 0 24 24'
                          fill='none'
                          stroke='currentColor'
                          strokeWidth='2'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          className='lucide lucide-circle-alert text-[#5C6167]'
                        >
                          <circle cx='12' cy='12' r='10' />
                          <line x1='12' x2='12' y1='8' y2='12' />
                          <line x1='12' x2='12.01' y1='16' y2='16' />
                        </svg>
                      </span>
                    )}
                  </div>
                  <p className='md:max-w-[360px] max-w-[340px] text-start pt-[4px] text-[12px] font-normal leading-[18px] text-[#5C6167]'>
                    {item.description}
                  </p>
                </div>
                <span className='whitespace-nowrap md:text-[14px] text-[12px] font-medium text-[#1D2126]'>
                  {item.cost}
                </span>
              </div>
            ))}
          </DialogDescription>
        </DialogHeader>
        {/* Custom Close Button */}
        <div className='flex justify-end pt-4'>
          <DialogClose asChild>
            <button className='rounded-[28px] border-[1px] border-[#D3D6DA] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-gray-700'>
              Close
            </button>
          </DialogClose>
        </div>
    </div>
  )
}
export default CreditDetailsPopup