'use client'

import Button from '@/components/ui/Button'
import { Bell, Search } from 'lucide-react'
import Image from 'next/image'
import profileThumb from '@/public/images/profileThumb.png'
import Link from 'next/link'
import { signOut } from '@/app/(main)/agency/(auth)/actions'
import { useState } from 'react'

const HeaderAuthControls = () => {
  const [isLoggingOut, setIsLoggingOut] = useState<boolean>(false)

  const handleSignOut = async () => {
    setIsLoggingOut(true)
    await signOut()
    setIsLoggingOut(false)
  }

  return (
    <div className='flex items-center gap-6'>
      <Button variant={'clear'} size={'clear'}>
        <Search />
      </Button>
      <Button variant={'clear'} size={'clear'}>
        <Bell />
      </Button>
      <Link href={'/profile'} className='flex w-max items-center gap-2'>
        <Image src={profileThumb.src} alt={'Profile'} width={48} height={48} />
        <div className='font-medium'>Account</div>
      </Link>
      <Button
        onClick={handleSignOut}
        variant={'clear'}
        size={'clear'}
        className='w-max'
        disabled={isLoggingOut}
      >
        Sign out
      </Button>
    </div>
  )
}

export default HeaderAuthControls
