'use client'

import React, { useState } from 'react'
import Button from '@/components/ui/Button'
import { Bell, Search, ChevronDown } from 'lucide-react'
import Link from 'next/link'
import { signOut } from '@/app/(main)/agency/(auth)/actions'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { User } from '@prisma/client'

const HeaderAuthControls = ({ user }: { user: User }) => {
  const [isLoggingOut, setIsLoggingOut] = useState<boolean>(false)

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [isNotification, setIsNotification] = useState<boolean>(true)

  const handleSignOut = async () => {
    setIsLoggingOut(true)
    await signOut()
    setIsLoggingOut(false)
  }

  return (
    <div className='flex items-center space-x-6'>
      <DropdownMenu>
        <DropdownMenuTrigger className='flex items-center space-x-1 text-sm text-gray-700 hover:text-gray-900'>
          <span>English</span>
          <ChevronDown className='h-6 w-6 text-gray-500' />
        </DropdownMenuTrigger>
        <DropdownMenuContent className='w-32 rounded-md border border-gray-200 bg-white shadow-lg'>
          <DropdownMenuItem className='cursor-pointer px-3 py-2 text-sm hover:bg-gray-100'>
            English
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <button className='rounded-full p-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900'>
        <Search className='h-6 w-6 text-gray-500' />
      </button>

      <button className='relative rounded-full p-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900'>
        <Bell className='h-6 w-6 text-gray-500' />
        {isNotification ? (
          <span className='absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500'></span>
        ) : null}
      </button>

      <DropdownMenu>
        <DropdownMenuTrigger className='flex items-center space-x-3 rounded-full px-2 py-1 transition-colors hover:bg-gray-50'>
          <div className='flex items-center space-x-3'>
            <div className='flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-sm font-medium text-indigo-600'>
              {user?.email?.[0]?.toUpperCase()}
            </div>

            <span className='text-sm font-medium text-[#646363]'>
              {user?.email?.split('@')[0]}
            </span>
            <ChevronDown className='h-6 w-6 text-gray-500' />
          </div>
        </DropdownMenuTrigger>

        <DropdownMenuContent className='mt-1 w-48 rounded-md border border-gray-200 bg-white shadow-lg'>
          <DropdownMenuItem className='cursor-pointer px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'>
            <Button
              onClick={handleSignOut}
              variant={'clear'}
              size={'clear'}
              className='w-max'
              disabled={isLoggingOut}
            >
              Sign out
            </Button>
          </DropdownMenuItem>
          <DropdownMenuItem className='cursor-pointer px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'>
            <Link href={'/profile'} className='flex w-max items-center gap-2'>
              Profile
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export default HeaderAuthControls
