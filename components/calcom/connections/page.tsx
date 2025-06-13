import React from 'react'
import Button from '@/components/ui/Button'
import Link from 'next/link'
import CONNECTIONS from './connectionsData'

export default function CalConnectionPage() {
  return (
    <div className='mx-auto w-full p-4 sm:p-6'>
      <h1 className='mb-1 text-2xl font-bold'>Connections</h1>
      <p className='mb-6 text-sm text-gray-500'>Connecting tools</p>
      <div className='grid w-full grid-cols-1 justify-start gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3'>
        {CONNECTIONS.map(conn => (
          <div
            key={conn.name}
            className='flex w-full flex-col items-start rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-shadow duration-150 hover:shadow-md'
          >
            <div className='mb-2 h-[60px] w-[60px]'>{conn.icon}</div>
            <div className='mb-4 text-base font-semibold'>{conn.name}</div>
            <div className='mb-4 line-clamp-3 text-sm text-gray-500'>
              {conn.description}
            </div>
            <Link href={`/cal/connections/${conn.id}`} className='w-full'>
              <Button className='w-full rounded-full border bg-white py-1.5 text-[13px] font-medium text-gray-700 hover:bg-gray-100'>
                Details
              </Button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
