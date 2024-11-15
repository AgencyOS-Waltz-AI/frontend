import Link from 'next/link'
import Image from 'next/image'
import React from 'react'
import logo from '@/public/images/waltzlogo.svg'
import { Search, Bell, ChevronDown } from 'lucide-react'
// import { createClient } from '@/utils/supabase/server'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'

export default async function BuilderHeader() {

  // TODO: Uncomment this when we have a real user
  // const supabase = createClient()
  // const {
  //   data: { user }
  // } = await supabase.auth.getUser()

  return (
    <nav className='w-full border-b border-gray-200 bg-white'>
      <div className='sm:px-6 lg:px-8 mx-auto px-6'>

      <div className="flex h-[64px] items-center justify-between px-6 py-3">
        
          <div className='flex-shrink-0'>
            <Link href='/'>
              <Image
                src={logo.src}
                alt='Waltz AI'
                width={108}
                height={40}
                className='md:w-[150px] md:h-[56px] h-[40px] w-[108px]'
              />
            </Link>
          </div>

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

              <span className='absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500'></span>
            </button>

            <DropdownMenu>
              <DropdownMenuTrigger className='flex items-center space-x-3 rounded-full px-2 py-1 transition-colors hover:bg-gray-50'>
                <div className='flex items-center space-x-3'>
                  <div className='flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-sm font-medium text-indigo-600'>
                   AJ
                  </div>

                  <span className='text-sm font-medium text-[#646363]'>
                    AJ
                  </span>
                  <ChevronDown className='h-6 w-6 text-gray-500' />
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent className='mt-1 w-48 rounded-md border border-gray-200 bg-white shadow-lg'>
                <DropdownMenuItem className='cursor-pointer px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'>
                  Profile
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  )
}