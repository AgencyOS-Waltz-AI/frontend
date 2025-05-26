"use client"
import React from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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
        'Send emails efficiently. Suitable for bulk email campaigns.',
      cost: '0.1 credit per email'
    }
  ]

  return (
    <div>
        <DialogHeader>
          <DialogTitle className='text-[18px] font-semibold text-heading-black lg:text-[20px]'>
            What Can Credits Buy?
          </DialogTitle>
          <DialogDescription>
            <p className='text-[14px] font-normal text-[#5C6167]'>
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
                  <p className='max-w-[360px] pt-[4px] text-[12px] font-normal leading-[18px] text-[#5C6167]'>
                    {item.description}
                  </p>
                </div>
                <span className='text-[14px] font-medium text-[#1D2126]'>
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
