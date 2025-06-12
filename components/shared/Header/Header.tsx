'use client'
import Link from 'next/link'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import logo from '@/public/images/waltzlogo.svg'
// import { createClient } from '@/utils/supabase/server'
// import prisma from '@/prisma/prisma-client'
import { User } from '@prisma/client'

import HeaderGuestControls from './HeaderGuestControls'
import HeaderAuthControls from './HeaderAuthControls'
import { getUserData } from '@/app/(main)/agency/(auth)/helper'
// import { usePathname } from 'next/navigation'
import { useCredits } from "@/context/credits-context/Credits-context";


export default function BuilderHeader() {

  // const [creditsSummary, setCreditsSummary] = useState<CreditsSummary>({
  //   total_available: 0,
  //   total_used: 0,
  //   remaining: 0,
  //   feature_usage: {}
  // })

  const [user, setUser] = useState<User | null>(null)
  const { creditsSummary, fetchCreditsSummary } = useCredits();

  

  useEffect(() => {
    const userData = getUserData();
    console.log("userData in header", userData);
    if (userData) {
      setUser(userData);
    }
  }, []);



  useEffect(() => {
    if (user) {
      fetchCreditsSummary();
      console.log("creditsSummary in header", creditsSummary);
    }
  }, [user]);

  // const [user, setUser] = React.useState(null)
  // const user = getUserData()
  // const supabase = createClient()
  // React.useEffect(() => {
  //   const user = getUser()

  //   if (user) {
  //     try {
  //       setUser(user)
  //     } catch (error) {
  //       console.error('Invalid user data in localStorage:', error)
  //     }
  //   }
  // }, [])
  // const pathname = usePathname()

  //   const hiddenPaths = ['/signin', '/signup', '/forgotpassword', '/verifyemail'];
  //   console.log("pathname",pathname)

  //   const showHeader = hiddenPaths.some(path => pathname.includes(path));
  //   console.log("showHeader", showHeader)
  // if (showHeader) return
  // const {
  //   data: { user: authUser }
  // } = await supabase.auth.getUser()

  // const user = authUser?.email
  //   ? await prisma.user.findUnique({
  //       where: {
  //         email: authUser.email
  //       }
  //     })
  //   : null

  return (
    <nav className='h-[65px] w-full border-b border-gray-200 bg-white'>
      <div className='mx-auto h-full px-6 sm:px-6 lg:px-8'>
        <div className='flex h-full items-center justify-between px-6'>
          <div className='flex h-full items-center'>
            <Link href='/' className='flex h-full items-center'>
              <div className='flex h-full items-center'>
                <Image
                  src={logo.src}
                  alt='Waltz AI'
                  width={108}
                  height={40}
                  className='h-[30px] w-[108px] md:h-[40px] md:w-[150px]'
                  style={{ objectFit: 'contain' }}
                  priority
                />
              </div>
            </Link>
          </div>
          {user ? <HeaderAuthControls user={user}
                  remainingCredits={creditsSummary?.remaining} 
                  planName={creditsSummary?.plan_name} 
                  nextChargeDate={creditsSummary?.next_charge_date} 
          /> : <HeaderGuestControls />}
        </div>
      </div>
    </nav>
  )
}
