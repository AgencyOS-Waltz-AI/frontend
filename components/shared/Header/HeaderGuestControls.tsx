import React from 'react'
import Button from '@/components/ui/Button'
import Link from 'next/link'

const HeaderGuestControls = () => {
  return (
    <div className='flex w-full max-w-max items-center gap-6 h-full'>
      <Link href={'/agency/signin'} className='font-medium flex items-center h-full'>
        Sign in
      </Link>
      <Button
        variant={'clear'}
        size={'clear'}
        className='hover:text-darkGray rounded-3xl border border-ui-darkGray bg-ui-darkGray px-6 py-3 font-medium text-white duration-200 ease-in-out hover:bg-white hover:text-ui-darkGray flex items-center'
      >
        Get started
      </Button>
    </div>
  )
}

export default HeaderGuestControls
