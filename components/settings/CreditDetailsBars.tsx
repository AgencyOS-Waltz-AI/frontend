'use client'
import { useState } from 'react'
import Image from 'next/image'
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useRouter, useSearchParams } from 'next/navigation';

import CreditDetailsPopup from './CreditDetailsPopup'
type UsageInfo = {
  type: string
  color: string
  percentage: number
  credits: number
}
type HoverPosition = {
  x: number
} | null
export default function CreditDetailsBars() {
  const [hoverPosition, setHoverPosition] = useState<HoverPosition>(null)
  const [hoverInfo, setHoverInfo] = useState<UsageInfo | null>(null)
  const router = useRouter();
  const searchParams = useSearchParams();

  const creditData = {
    available: 234,
    used: 766,
    total: 1000,
    renewalDays: 19,
    usageBreakdown: [
      {
        type: 'Page generation',
        color: 'bg-[#739DFF]',
        percentage: 17,
        credits: 192
      },
      {
        type: 'Image generation',
        color: 'bg-[#F9AE55]',
        percentage: 17,
        credits: 130
      },
      {
        type: 'Image editing',
        color: 'bg-[#FF7D61]',
        percentage: 18,
        credits: 138
      },
      {
        type: 'Object removal',
        color: 'bg-[#BC8EFE]',
        percentage: 20,
        credits: 153
      },
      {
        type: 'Email sending',
        color: 'bg-[#C2E966]',
        percentage: 16,
        credits: 153
      }
    ]
  }
  const usedPercentage = (creditData.used / creditData.total) * 100
  const activeServices = creditData.usageBreakdown.filter(
    item => item.percentage > 0
  )
  const hasMultiple = activeServices.length > 1
  const handleBarHover = (
    event: React.MouseEvent<HTMLDivElement>,
    item: UsageInfo
  ) => {
    const container = event.currentTarget.closest(
      '.bar-wrapper'
    ) as HTMLElement | null
    if (!container) return
    const containerRect = container.getBoundingClientRect()
    const x = event.clientX - containerRect.left
    setHoverPosition({ x })
    setHoverInfo(item)
  }
  const handleBarLeave = () => {
    setHoverPosition(null)
    setHoverInfo(null)
  }

  const handleGetMoreCredit= () => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('view', 'credits');
    router.push(`?${params.toString()}`);
    console.log("Get Credits") 
  };

  return (
    <>
      <div className='w-full rounded-[8px] border border-[#D3D6DA] bg-white p-6 shadow-sm'>
        {/* Header */}
        <div className='flex md:flex-col lg:flex-row'>
          <div className='mb-4 flex flex-col md:flex-row md:items-start xl:items-center'>
            <div className='mr-4 h-[50px] w-[50px] rounded-full bg-[#EAF0FF] p-4 lg:h-[56px] lg:w-[56px]'>
              <Image
                src='/workspace-images/coins.svg'
                width={28}
                height={28}
                alt='coins'
              />
            </div>
            <div className='flex flex-row items-start lg:flex-col xl:flex-row'>
              <div>
                <h2 className='font-bold md:text-[18px] xl:text-[24px]'>
                  Available Credits: {creditData.available}
                </h2>
                <p className='text-[14px] font-normal text-[#1D2126]'>
                  {' '}
                  Credits Used:{creditData.used}
                </p>
              </div>
              <div className='ml-5 mt-0 rounded-[6px] border-[1px] border-[#66ABFF] px-4 lg:ml-0 lg:mt-5 xl:ml-6 xl:mt-0'>
                <h4 className='py-1 text-[14px] font-normal xl:text-[16px]'>
                  Renewed in {creditData.renewalDays} days
                </h4>
              </div>
            </div>
          </div>
          <div className='flex flex-row md:space-x-2 lg:ml-auto lg:flex-col lg:space-x-4 xl:flex-row'>
            <Dialog>
              <DialogTrigger
                className='rounded-[28px] border-[1px] border-[#D3D6DA]'
                asChild
              >
                <button className='h-[40px] w-[170px] text-[12px] font-semibold text-[#5C6167] xl:w-[197px] xl:text-[14px]'>
                  What Can Credits Buy?
                </button>
              </DialogTrigger>
              <DialogContent className='rounded-[16px] bg-[#FFFFFF] sm:max-w-[560px] xl:top-[calc(50%-385px)] xl:translate-y-0'>
              
              <CreditDetailsPopup />
              </DialogContent>
            </Dialog>
            <button onClick={handleGetMoreCredit} className='h-[40px] w-[156px] rounded-[28px] bg-ui-orange text-[12px] font-semibold text-[#FFFFFF] md:mt-0 lg:mt-3 xl:mt-0 xl:text-[14px]'>
              Get More Credits
            </button>
          </div>
        </div>
        {/* Progress bar */}
        <div className='bar-wrapper relative mb-3 mt-6 overflow-visible'>
          <div
            className='relative flex h-[24px] w-full overflow-visible rounded-md bg-gray-100'
            onMouseLeave={handleBarLeave}
          >
            {activeServices.map((item, index) => {
              const isFirst = index === 0
              const isLast = index === activeServices.length - 1
              return (
                <div
                  key={item.type}
                  className={`h-full ${item.color} ${hasMultiple && index > 0 ? 'ml-0.5' : ''} ${isFirst ? 'rounded-l-[8px]' : ''} ${isLast ? '' : ''}`}
                  style={{
                    width: `${item.percentage}%`
                  }}
                  onMouseMove={e => handleBarHover(e, item)}
                />
              )
            })}
            {/* Tooltip */}
            {hoverPosition && hoverInfo && (
              <div
                className='absolute z-50 flex h-[58px] w-[116px] items-center justify-center rounded bg-[#353A41] text-sm text-white shadow-lg'
                style={{
                  left: `${hoverPosition.x}px`,
                  top: '-40px',
                  transform: 'translateX(-50%)'
                }}
              >
                <div className='flex flex-col items-center'>
                  <div className='text-xs text-[#FFFFFF]'>{hoverInfo.type}</div>
                  <div className='font-bold'>{hoverInfo.credits} credit(s)</div>
                </div>
                <div className='absolute bottom-[-4px] left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 transform bg-black'></div>
              </div>
            )}
          </div>
        </div>
        {/* Legend */}
        <div className='mt-[16px] flex flex-wrap gap-x-3 xl:gap-x-6'>
          {creditData.usageBreakdown.map(item => (
            <div key={item.type} className='flex items-center'>
              <div className={`h-3 w-3 rounded-full ${item.color} mr-2`}></div>
              <span className='text-[12px] font-normal text-[#000000]'>
                {item.type}
              </span>
            </div>
          ))}
        </div>
        {/* Info Message */}
        <div className='my-6 flex w-full items-start gap-4 rounded-[8px] bg-[#E5F1FF] px-[12px] py-[12px] xl:gap-6'>
          <div>
            <svg
              width='24'
              height='24'
              viewBox='0 0 20 20'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
              className='h-[18px] w-[18px] xl:h-[24px] xl:w-[24px]'
            >
              <path
                fill-rule='evenodd'
                clip-rule='evenodd'
                d='M10 20C15.5228 20 20 15.5228 20 10C20 4.47715 15.5228 0 10 0C4.47715 0 0 4.47715 0 10C0 15.5228 4.47715 20 10 20ZM10.8629 5.87963C10.8733 5.39691 10.4848 5 10.002 5C9.51937 5 9.13098 5.39656 9.14103 5.87907L9.25294 11.2536C9.26141 11.6603 9.59349 11.9855 10.0002 11.9855C10.4068 11.9855 10.7388 11.6606 10.7475 11.2541L10.8629 5.87963ZM9.29091 14.6908C9.48788 14.8969 9.72424 15 10 15C10.1818 15 10.347 14.9533 10.4955 14.8599C10.647 14.7633 10.7682 14.6345 10.8591 14.4734C10.953 14.3124 11 14.1337 11 13.9372C11 13.6473 10.9 13.3994 10.7 13.1932C10.503 12.9871 10.2697 12.8841 10 12.8841C9.72424 12.8841 9.48788 12.9871 9.29091 13.1932C9.09697 13.3994 9 13.6473 9 13.9372C9 14.2335 9.09697 14.4847 9.29091 14.6908Z'
                fill='#2E6CFF'
              ></path>
            </svg>
          </div>
          <p className='text-[12px] font-medium text-[#646363] lg:text-[14px] xl:text-[16px]'>
            Use them to create, design and edit with Walter. Walter credits
            refill at the start of each billing cycle. Once you&apos;ve reached your
            credits this month, don&apos;t worry! These limits will reset at the
            beginning of your next billing cycle or you can buy more credits.
          </p>
        </div>
      </div>
    </>
  )
}