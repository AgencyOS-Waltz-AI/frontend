'use client'

import { useState } from 'react'
// import { Bell, Search, ChevronDown } from 'lucide-react'
import { ChevronDown } from 'lucide-react'
// import Link from 'next/link'
import { signOut } from '@/lib/auth-service'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { User } from '@prisma/client'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { removeUser } from '@/app/(main)/agency/(auth)/helper'

const HeaderAuthControls = ({ user }: { user: User }) => {
  const router = useRouter()
  const [isLoggingOut, setIsLoggingOut] = useState<boolean>(false)

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [isNotification, setIsNotification] = useState<boolean>(true)

  const handleSignOut = async () => {
    setIsLoggingOut(true)
    localStorage.removeItem('landingPage')
    await signOut()
    setIsLoggingOut(false)
    router.push('/agency/signin')
  }

  return (
    <div className='flex h-full items-center space-x-6'>
      <div className='flex h-full items-center'>
        <DropdownMenu>
          <DropdownMenuTrigger className='flex h-full items-center space-x-1 px-2 text-sm text-gray-700 hover:text-gray-900 md:px-0'>
            <span className='my-auto'>English</span>
            <ChevronDown className='my-auto h-6 w-6 text-gray-500' />
          </DropdownMenuTrigger>
          <DropdownMenuContent className='w-32 rounded-md border border-gray-200 bg-white shadow-lg'>
            <DropdownMenuItem className='cursor-pointer px-3 py-2 text-sm hover:bg-gray-100'>
              English
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className='flex h-full items-center'>
        <DropdownMenu>
          <DropdownMenuTrigger className='flex h-full items-center space-x-3 px-2 text-sm hover:bg-gray-50'>
            <div className='my-auto flex items-center space-x-3'>
              {user?.avatarUrl ? (
                <div className='relative h-8 w-8 overflow-hidden rounded-full'>
                  <Image 
                    src={`${user.avatarUrl}?t=${Date.now()}`}
                    alt="User avatar"
                    fill
                    className='object-cover'
                    unoptimized
                  />
                </div>
              ) : (
                <div className='flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-sm font-medium text-indigo-600'>
                  {user?.email?.[0]?.toUpperCase()}
                </div>
              )}
              <span className='text-sm font-medium text-[#646363]'>
                {user?.email?.split('@')[0]}
              </span>
              <ChevronDown className='h-6 w-6 text-gray-500' />
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent className='mt-1 w-48 rounded-md border border-gray-200 bg-white shadow-lg'>
            <DropdownMenuItem
              className='cursor-pointer px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'
              onClick={handleSignOut}
              disabled={isLoggingOut}
            >
              Sign out
            </DropdownMenuItem>
            {/* <DropdownMenuItem className='cursor-pointer px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'>
            <Link href={'/profile'} className='flex w-max items-center gap-2'>
              Profile
            </Link>
          </DropdownMenuItem> */}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}

export default HeaderAuthControls