import moment from 'moment'
import Image from 'next/image'
import React from 'react'

interface EmailCardProps {
  email: string
  date: string
  type: string
}

const EmailCard = ({ email, date, type }: EmailCardProps) => {
  return (
    <div className='flex items-center space-x-3 border-t border-[#E3E5E8] px-5 py-4'>
      <Image
        src='/images/mail-time2.svg'
        alt='Waltz AI'
        width={24}
        height={24}
        className='brightness-0 invert filter [filter:_brightness(0)_saturate(100%)_invert(74%)_sepia(80%)_saturate(5904%)_hue-rotate(346deg)_brightness(103%)_contrast(101%)]'
      />

      <div>
        <div className='text-xs font-semibold text-[#1D2126] md:text-sm lg:text-base'>
          {type === 'email_delivered' && <span>Received an Email</span>}
          {type === 'email_bounce' && <span>Email Bounced</span>}
          {type === 'email_open' && <span>Opened an Email</span>}{' '}
          <span className='text-[#FE6434] underline underline-offset-2'>
            {email || ''}
          </span>
        </div>
        <div className='text-xs text-[#9BA2AB] lg:text-sm'>
          {moment(date).format('MMM DD, YYYY - hh:mm A [ET]') ||
            'Mar 10, 2025 - 05:51 PM ET'}
        </div>
      </div>
    </div>
  )
}

export default EmailCard
