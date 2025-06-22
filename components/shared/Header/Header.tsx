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
import { useCreditUsage } from '@/hooks/useCreditUsage' // Import the new hookimport { useIsMobile } from '@/hooks/use-mobile'
import ChatbotWrapper from '../chatbox/NewChatbotWrapper'
import MobileSidebar from '../MobileSidebar'
import { useIsMobile } from '@/hooks/use-mobile'
import { useChatbot } from '@/context/chatbot-context/chatbotContext'
import { ProModal } from '../ProModal'

export default function BuilderHeader() {
  const [user, setUser] = useState<User | null>(null)
  // const [isChatbotOpen, setIsChatbotOpen] = useState(false)
  const { isChatbotOpen, setIsChatbotOpen } = useChatbot()

  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [windowWidth, setWindowWidth] = useState(0)
  const [isLaptop, setIsLaptop] = useState(false)
  const [isIPadMini, setIsIPadMini] = useState(false)
  const [isTablet, setIsTablet] = useState(false)
  const { creditsSummary, fetchCreditsSummary } = useCredits()
  const { creditUsage, isConnected } = useCreditUsage()

  const detectIPadMini = () => {
    if (typeof window === 'undefined') return false

    const viewportWidth = window.innerWidth
    const viewportHeight = window.innerHeight

    // iPad Mini 2021 viewport dimensions are around 744 x 1059
    const isIPadMiniPortrait =
      viewportWidth >= 740 &&
      viewportWidth <= 750 &&
      viewportHeight >= 1050 &&
      viewportHeight <= 1070

    const isIPadMiniLandscape =
      viewportWidth >= 1050 &&
      viewportWidth <= 1070 &&
      viewportHeight >= 740 &&
      viewportHeight <= 750

    return isIPadMiniPortrait || isIPadMiniLandscape
  }

  useEffect(() => {
    const userData = getUserData()
    if (userData) {
      setUser(userData)
    }
  }, [])

  useEffect(() => {
    if (user) {
      fetchCreditsSummary()
    }
  }, [user, fetchCreditsSummary])

  useEffect(() => {
    const checkDeviceType = () => {
      const width = window.innerWidth
      setWindowWidth(width)
      // setIsMobile(width < 768)
      setIsTablet(width >= 768 && width <= 1024)
      setIsLaptop(width >= 1024)
      setIsIPadMini(detectIPadMini())
    }

    checkDeviceType()
    window.addEventListener('resize', checkDeviceType)
    return () => window.removeEventListener('resize', checkDeviceType)
  }, [])

  const isMobile = useIsMobile()

  const walterButtonStyles = `flex item-center gap-4 shadow-lg py-1 ${isMobile ? 'px-6' : 'px-4'} bg-black bg-opacity-5 border-2 border-white`

  return (
    <nav className='h-[64px] w-full border-b border-gray-200 bg-white'>
      <div className='mx-auto h-full sm:px-2 md:px-4 lg:px-8'>
        <div className='flex h-full items-center justify-between sm:px-2 md:px-4 lg:px-6'>
          <div className='order-1 flex h-full items-center'>
            <Link href='/' className='flex h-full items-center'>
              <div className='flex h-full items-center'>
                <Image
                  src={isMobile ? '/images/AiLogoWithoutText.svg' : logo.src}
                  alt='Waltz AI'
                  width={108}
                  height={40}
                  className={'h-[30px] w-[108px] md:h-[40px] md:w-[150px]'}
                  style={{ objectFit: 'contain' }}
                  priority
                />
              </div>
            </Link>
          </div>
          <div
            className={`relative ${isMobile ? 'order-3' : 'order-2 flex-1'} `}
          >
            {!isChatbotOpen && (
              <button
                onClick={() => setIsChatbotOpen(true)}
                className={`${!isMobile ? 'absolute left-[45%] top-[-3px] flex translate-y-[-45%]' : 'mr-0'} items-center ${walterButtonStyles} justify-center rounded-full transition-transform hover:scale-105`}
              >
                <Image
                  src='/images/walter-logo.png'
                  alt='Chatbot'
                  width={32}
                  height={32}
                  className='max-h-8 min-h-6 min-w-6 max-w-8'
                  loading='eager'
                />
                {isLaptop && (
                  <p className='text-lg font-medium'>How can I help you?</p>
                )}
              </button>
            )}
          </div>
          <div className={`${isMobile ? 'order-2' : 'order-3'}`}>
            {user ? (
              <HeaderAuthControls
                user={user}
                remainingCredits={
                  creditUsage?.available || creditsSummary?.remaining
                }
                planName={creditsSummary?.plan_name}
                nextChargeDate={creditsSummary?.next_charge_date}
              />
            ) : (
              <HeaderGuestControls />
            )}
          </div>
          {isMobile && (
            <div className='order-4'>
              <button
                className='flex h-full items-center'
                onClick={() => setIsSidebarOpen(prev => !prev)}
              >
                <Image
                  src={'/images/hamburger-menu.svg'}
                  alt='Menu'
                  className='mr-8 h-5 w-5'
                  width={10}
                  height={10}
                />
              </button>
            </div>
          )}
        </div>
      </div>
      <ChatbotWrapper isOpen={isChatbotOpen} setIsOpen={setIsChatbotOpen} />
      {isMobile && (
        <MobileSidebar
          user={user!}
          isSidebarOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          remainingCredits={creditsSummary?.remaining}
          planName={creditsSummary?.plan_name}
          nextChargeDate={creditsSummary?.next_charge_date}
        />
      )}
    </nav>
  )
}
