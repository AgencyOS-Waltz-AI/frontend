'use client'
import Link from 'next/link'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import logo from '@/public/images/waltzlogo.svg'
import { User } from '@/types/user'
import HeaderGuestControls from './HeaderGuestControls'
import HeaderAuthControls from './HeaderAuthControls'
import { DEFAULT_SUBACCOUNT_ID, DEFAULT_LANDING_ID } from '@/utils/constants'
import { getUserData } from '@/app/(main)/agency/(auth)/helper'
import { createClient } from '@/utils/supabase/client'
import { useCredits } from '@/context/credits-context/Credits-context'
import { useCreditUsage } from '@/hooks/useCreditUsage' // Import the new hookimport { useIsMobile } from '@/hooks/use-mobile'
import ChatbotWrapper from '../chatbox/NewChatbotWrapper'
import MobileSidebar from '../MobileSidebar'
import { useChatbot } from '@/context/chatbot-context/chatbotContext'
import { useSubscription } from '@/context/subscription-context/SubscriptionContext'
import { useIsMobile } from '@/hooks/use-mobile'

// Helper function to check for OAuth cookie data
const getOAuthUserData = (): User | null => {
  if (typeof window === 'undefined') return null

  const cookies = document.cookie.split(';')
  const oauthCookie = cookies.find(cookie =>
    cookie.trim().startsWith('oauth_user_setup=')
  )

  if (oauthCookie) {
    try {
      const cookieValue = oauthCookie.split('=')[1]
      const userData = JSON.parse(decodeURIComponent(cookieValue))

      // Create a partial user object with the available data
      return {
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        avatarUrl: userData.avatarUrl,
        userId: userData.email
      }
    } catch (error) {
      return null
    }
  }

  return null
}

export default function BuilderHeader() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoadingAuth, setIsLoadingAuth] = useState(true)
  // const [isChatbotOpen, setIsChatbotOpen] = useState(false)
  const { isChatbotOpen, setIsChatbotOpen } = useChatbot()

  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [windowWidth, setWindowWidth] = useState(0)
  const [isLaptop, setIsLaptop] = useState(false)
  const [isIPadMini, setIsIPadMini] = useState(false)
  const [isTablet, setIsTablet] = useState(false)
  const { creditsSummary, fetchCreditsSummary } = useCredits()
  const { creditUsage, isConnected } = useCreditUsage()
  const { plan } = useSubscription()
  const isPro = plan && plan.toLowerCase().includes('pro')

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
    const checkUserAuth = async () => {
      setIsLoadingAuth(true)

      // First check for OAuth cookie data (highest priority)
      let userData = getOAuthUserData()

      // If no OAuth cookie, check localStorage
      if (!userData) {
        const helperUserData = getUserData()
        if (helperUserData) {
          userData = {
            email: helperUserData.email || '',
            firstName: helperUserData.firstName || '',
            lastName: helperUserData.lastName || '',
            avatarUrl: helperUserData.avatarUrl || null,
            userId: helperUserData.userId || helperUserData.email || ''
          }
        }
      }

      // If still no user, check Supabase session
      if (!userData) {
        try {
          const supabase = createClient()
          const {
            data: { session }
          } = await supabase.auth.getSession()

          if (session?.user) {
            // Create a temporary user object from Supabase session
            userData = {
              email: session.user.email || '',
              firstName:
                session.user.user_metadata?.full_name?.split(' ')[0] || '',
              lastName:
                session.user.user_metadata?.full_name?.split(' ')[1] || '',
              avatarUrl:
                session.user.user_metadata?.avatar_url ||
                session.user.user_metadata?.picture ||
                null,
              userId: session.user.id
            }
          }
        } catch (error) {
          // Silently fail if Supabase session check fails
        }
      }

      if (userData) {
        setUser(userData)
      }

      setIsLoadingAuth(false)
    }

    checkUserAuth()

    // Listen for user data updates from OAuthUserSetup component
    const handleUserDataUpdate = (event: CustomEvent) => {
      const { userInfo } = event.detail
      if (userInfo?.user) {
        setUser(userInfo.user)
        setIsLoadingAuth(false)
      }
    }

    window.addEventListener(
      'userDataUpdated',
      handleUserDataUpdate as EventListener
    )

    return () => {
      window.removeEventListener(
        'userDataUpdated',
        handleUserDataUpdate as EventListener
      )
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

  const walterButtonStyles = `flex item-center gap-4 shadow-lg py-1 ${isMobile ? 'px-6' : 'px-4'} bg-white bg-opacity-10 border-2 border-white backdrop-blur-[4px]`
  const absolutePositionBreakpoint = isPro ? 1024 : 1250

  return (
    <nav className='h-[64px] w-full border-b border-gray-200 bg-white'>
      <div className='mx-auto h-full sm:px-2 md:px-4 lg:px-8'>
        <div className='relative flex h-full items-center justify-between sm:px-2 md:px-4 lg:px-6'>
          <div className='order-1 flex h-full items-center'>
            <Link 
              href={`/subaccount/${DEFAULT_SUBACCOUNT_ID}/landings/${DEFAULT_LANDING_ID}/landings`}
              className='flex h-full items-center'>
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
            className={
              isMobile
                ? 'order-3'
                : windowWidth >= absolutePositionBreakpoint
                  ? 'absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform'
                  : 'order-2 mr-3 flex flex-1 justify-end'
            }
          >
            {!isChatbotOpen && (
              <button
                onClick={() => setIsChatbotOpen(true)}
                className={`${!isMobile ? `flex w-${isLaptop ? '[260px]' : 'auto'}` : 'mr-0'} items-center ${walterButtonStyles} z-50 justify-center rounded-full transition-transform hover:scale-105`}
              >
                <Image
                  src='/images/walter-logo.png'
                  alt='Chatbot'
                  width={32}
                  height={32}
                  className={`max-h-8 min-h-6 min-w-6 max-w-8`}
                  loading='eager'
                />
                {isLaptop && (
                  <p className={`text-lg font-medium`}>How can I help you?</p>
                )}
              </button>
            )}
          </div>
          <div className={`${isMobile ? 'order-2' : 'order-3'}`}>
            {/* Don't show anything while loading auth to prevent flashing */}
            {!isLoadingAuth &&
              (user ? (
                <HeaderAuthControls
                  key={`${user.avatarUrl}-${Date.now()}`}
                  user={{
                    ...user,
                    avatarUrl: user.avatarUrl ? `${user.avatarUrl}?t=${Date.now()}` : null
                  }}
                  remainingCredits={
                    creditUsage?.available || creditsSummary?.remaining
                  }
                  planName={creditsSummary?.plan_name}
                  nextChargeDate={creditsSummary?.next_charge_date}
                  plan={plan}
                />
              ) : (
                <HeaderGuestControls />
              ))}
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
