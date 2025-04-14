// HeaderGuestControls.tsx
import React from 'react'
import Button from '@/components/ui/Button'
import Link from 'next/link'

const HeaderGuestControls = () => {
  return (
    <div className='flex h-full items-center gap-6'>
      <Link
        href={'/agency/signin'}
        className='flex h-full items-center font-medium'
      >
        <span className='my-auto'>Sign in</span>
      </Link>
      <div className='flex h-full items-center'>
        <Button
          variant={'clear'}
          size={'clear'}
          className='hover:text-darkGray rounded-3xl border border-ui-darkGray bg-ui-darkGray px-6 py-2 font-medium text-white duration-200 ease-in-out hover:bg-white hover:text-ui-darkGray'
        >
          Get started
        </Button>
      </div>
    </div>
  )
}

export default HeaderGuestControls
