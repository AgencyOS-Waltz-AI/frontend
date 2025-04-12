import Link from 'next/link'
import Image from 'next/image'
import React from 'react'
import logo from '@/public/images/waltzlogo.svg'
import { createClient } from '@/utils/supabase/server'
import prisma from '@/prisma/prisma-client'

import HeaderGuestControls from './HeaderGuestControls'
import HeaderAuthControls from './HeaderAuthControls'
// import { usePathname } from 'next/navigation'

export default async function BuilderHeader() {
  const supabase = createClient()
  // const pathname = usePathname()

//   const hiddenPaths = ['/signin', '/signup', '/forgotpassword', '/verifyemail'];
//   console.log("pathname",pathname)

//   const showHeader = hiddenPaths.some(path => pathname.includes(path));
//   console.log("showHeader", showHeader)
// if (showHeader) return
  const {
    data: { user: authUser }
  } = await supabase.auth.getUser()

  const user = authUser?.email
    ? await prisma.user.findUnique({
        where: {
          email: authUser.email
        }
      })
    : null

  return (
    <nav className='h-[8vh] w-full border-b border-gray-200 bg-white'>
      <div className='sm:px-6 lg:px-8 mx-auto px-6'>
        <div className='flex h-[64px] items-center justify-between px-6'>
          <div className='flex items-center h-full'>
            <Link href='/' className='flex items-center'>
              <div className="flex items-center justify-center">
                <Image
                  src={logo.src}
                  alt='Waltz AI'
                  width={108}
                  height={40}
                  className='md:w-[150px] md:h-[40px] h-[30px] w-[108px]'
                  style={{ objectFit: 'contain' }}
                  priority
                />
              </div>
            </Link>
          </div>
          {user ? <HeaderAuthControls user={user} /> : <HeaderGuestControls />}
        </div>
      </div>
    </nav>
  )
}
