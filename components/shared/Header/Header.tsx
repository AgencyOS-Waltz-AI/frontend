'use client'
import Link from 'next/link'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import logo from '@/public/images/waltzlogo.svg'
import { User } from '@prisma/client'
import HeaderGuestControls from './HeaderGuestControls'
import HeaderAuthControls from './HeaderAuthControls'
import { getUserData } from '@/app/(main)/agency/(auth)/helper'
import { useCredits } from '@/context/credits-context/Credits-context'
import { useCreditUsage } from '@/hooks/useCreditUsage' // Import the new hook
export default function BuilderHeader() {
  const [user, setUser] = useState<User | null>(null)
  const { creditsSummary, fetchCreditsSummary } = useCredits()
  const { creditUsage, isConnected } = useCreditUsage() // Add the credit usage hook
  useEffect(() => {
    const userData = getUserData();
    if (userData) {
      setUser(userData)
    }
  }, [])
  useEffect(() => {
    if (user) {
      fetchCreditsSummary()
    }
  }, [user, fetchCreditsSummary]);
  // Add this useEffect to log connection status
  useEffect(() => {
    console.log('WebSocket Connection Status:', isConnected ? 'Connected' : 'Disconnected')
    if (creditUsage) {
      console.log('Credit Usage Data:', creditUsage)
    }
  }, [isConnected, creditUsage])
  return (
    <nav className='h-[64px] w-full border-b border-gray-200 bg-white'>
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
          {user ? (
            <HeaderAuthControls
              user={user}
              remainingCredits={creditUsage?.available || creditsSummary?.remaining} // Use real-time data if available
              planName={creditsSummary?.plan_name}
              nextChargeDate={creditsSummary?.next_charge_date}
            />
          ) : (
            <HeaderGuestControls />
          )}
        </div>
      </div>
    </nav>
  )
}