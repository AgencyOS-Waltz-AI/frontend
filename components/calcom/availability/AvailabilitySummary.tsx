import React from 'react'
import GlobeIcon from '@/components/icons/GlobeIcon'
import Link from 'next/link'
import { SquareArrowOutUpRight } from 'lucide-react'
import { IAvailabilitySummaryProps } from '../types/availability'

export default function AvailabilitySummary({
  days,
  location,
  scheduleId
}: IAvailabilitySummaryProps) {
  return (
    <>
      <div className='flex flex-col gap-2 border-y border-gray-200 bg-white p-6'>
        <div className='grid max-w-[382px] grid-cols-3 gap-2'>
          {days.map(day => (
            <React.Fragment key={day.name}>
              <div className='text-gray-900'>{day.name}</div>
              {day.available ? (
                <>
                  <div>{day.start}</div>
                  <div>{day.end}</div>
                </>
              ) : (
                <div className='col-span-2 text-gray-400'>Unavailable</div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div className='flex items-center justify-between gap-2 px-6 text-sm text-gray-500'>
        <span className='flex items-center gap-1'>
          {' '}
          <GlobeIcon />
          {location}
        </span>

        {/* Edit link */}
        <div className='flex justify-end p-6'>
          <Link
            href={`/cal/availability/${scheduleId}`}
            target='_blank'
            className='flex items-center gap-1 whitespace-nowrap text-sm font-medium text-orange-500 hover:underline'
          >
            Edit availability <SquareArrowOutUpRight size={16} />
          </Link>
        </div>
      </div>
    </>
  )
}
