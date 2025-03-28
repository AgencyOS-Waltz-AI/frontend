
import moment from 'moment'
import Image from 'next/image'
import React from 'react'

interface EmailCardProps {
  email: string
  date: string
}

const EmailCard = ({ email, date }: EmailCardProps) => {
  return (
    <div className='flex items-center space-x-3 border-t border-gray-100 px-5 py-4'>
      <Image
        src='/images/mail-time2.svg'
        alt='Waltz AI'
        width={24}
        height={24}
        className=''
      />

      <div>
        <div className='text-xs font-semibold text-black md:text-sm lg:text-base'>
          Recieved an email{' '}
          <span className='text-blue-500 underline underline-offset-2'>
            {email || 'Email Name'}
          </span>
        </div>
        <div className='#A7A5A5 text-xs lg:text-sm'>
          {moment(date).format('MMM DD, YYYY - hh:mm A [ET]') ||
            'Mar 10, 2025 - 05:51 PM ET'}
        </div>
      </div>
    </div>
  )
}

export default EmailCard
