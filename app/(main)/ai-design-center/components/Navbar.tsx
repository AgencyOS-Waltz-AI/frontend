'use client'

import Image from 'next/image'
import { getUserData } from '@/app/(main)/agency/(auth)/helper'
import { ChevronDown } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { signOut } from '@/lib/auth-service'
import { User } from '@prisma/client'
import Link from 'next/link'
import { useCredits } from '@/context/credits-context/Credits-context'
import { useIsMobile } from '@/hooks/use-mobile'
import MobileSidebar from './MobileSideBar'
import ChatbotWrapper from '@/components/shared/chatbox/NewChatbotWrapper'
import { useChatbot } from '@/context/chatbot-context/chatbotContext'
import { DEFAULT_SUBACCOUNT_ID, DEFAULT_LANDING_ID } from '@/utils/constants'
import {
  Popover,
  PopoverTrigger,
  PopoverContent
} from '@/components/ui/popover'
import Button from '@/components/ui/Button'
import Portal from './Portal'
import { useSubscription } from '@/context/subscription-context/SubscriptionContext'
import { ProModal } from '@/components/shared/ProModal'

import { useCreditUsage } from '@/hooks/useCreditUsage'
import { WALTER_CHAT_MESSAGE_KEY } from '@/components/shared/chatbox/constants'
import { performCompleteLogout } from '@/lib/auth-utils'
export default function Navbar() {
  const router = useRouter()
  const pathname = usePathname()
  const [isLoggingOut, setIsLoggingOut] = useState<boolean>(false)
  const [user, setUserData] = useState<User | null>(null)
  const [mounted, setMounted] = useState(false)
  const [isCreditPopupOpen, setIsCreditPopupOpen] = useState<boolean>(false)
  const [windowWidth, setWindowWidth] = useState(0)
  const [isLaptop, setIsLaptop] = useState(false)
  const [isIPadMini, setIsIPadMini] = useState(false)
  const [isTablet, setIsTablet] = useState(false)



  const { creditsSummary, fetchCreditsSummary } = useCredits()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const isMobile = useIsMobile()
  const { isChatbotOpen, setIsChatbotOpen } = useChatbot()
  const { creditUsage, isConnected } = useCreditUsage()
  const { plan } = useSubscription()
  const isPro = plan && plan.toLowerCase().includes('pro')
  const [proModalOpen, setProModalOpen] = useState(false)
  const redirectURL =
    typeof window !== 'undefined' ? window.location.pathname : ''

  useEffect(() => {
    setMounted(true)
    const user = getUserData()
    setUserData(user)
  }, [])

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

  useEffect(() => {
    if (user) {
      fetchCreditsSummary()
    }
  }, [user])

  useEffect(() => {
    const isShouldOpenPopup = shouldCreditPopupOpen()
    setIsCreditPopupOpen(isShouldOpenPopup)
  }, [JSON.stringify(creditsSummary)])

  function shouldCreditPopupOpen(): boolean {
    if (
      creditsSummary &&
      creditsSummary?.remaining < 4 &&
      window?.location?.pathname === '/ai-design-center/generate-image'
    ) {
      return true
    }
    return false
  }

  const handleToggle = () => {
    setIsCreditPopupOpen(prev => !prev)
  }

  const handleSignOut = async () => {
    performCompleteLogout(router, setIsLoggingOut)
  }
  const handleGetMoreCredit = () => {
    router.push('/settings/workspace?view=credits')
  }

  const handleBackClick = (): void => {
    router.push(`/subaccount/${DEFAULT_SUBACCOUNT_ID}/landings/${DEFAULT_LANDING_ID}/landings`)
  }

  const calculateDaysUntilNextBilling = (nextChargeDate: string) => {
    if (!nextChargeDate) {
      return 0
    }
    try {
      const today = new Date()
      const nextBillingDate = new Date(nextChargeDate)
      if (isNaN(nextBillingDate.getTime())) {
        return null
      }
      const diffTime = nextBillingDate.getTime() - today.getTime()
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      if (diffDays < 0) {
        return 0
      }
      return diffDays
    } catch (error) {
      console.error('Error calculating next billing date:', error)
      return null
    }
  }

  const daysUntilBilling =
    creditsSummary?.next_charge_date &&
    creditsSummary?.next_charge_date !== undefined
      ? calculateDaysUntilNextBilling(creditsSummary?.next_charge_date)
      : 0

  // Determine mode based on pathname
  const isDarkMode = pathname === '/ai-design-center/generate-image'
  const isAskWalterHidden = [
    '/ai-design-center/generate-image',
    '/ai-design-center/image-editor'
  ].includes(pathname)
  const walterButtonStyles = `flex item-center gap-4 shadow-lg py-1 ${isMobile ? 'px-6' : 'px-4'} bg-white bg-opacity-10 border-2 border-white backdrop-blur-[4px]`

  if (isDarkMode && isMobile) {
    return (
      <div className='max-w-screen flex h-16 items-center justify-between border-b border-gray-800 bg-heading-black px-4'>
        {/* Left Section: Back + Divider + Logo */}
        <div className='flex items-center'>
          {/* Back Icon */}
          <button onClick={() => router.push('/ai-design-center/main')}>
            <Image
              src='/images/sidebar/back-icon.svg'
              alt='Back'
              width={32}
              height={32}
            />
          </button>

          {/* Vertical Red Divider */}
          <div className='mx-3 h-6 w-px bg-gray-800' />

          {/* Logo + Text */}
          <div className='flex items-center gap-2'>
            <Image
              src='/images/AiLogoWithoutText.svg'
              alt='Waltz Logo'
              width={36}
              height={36}
            />
            <span className='text-md font-semibold text-white'>
              Waltz AI Builder
            </span>
          </div>
        </div>

        {/* Right: Hamburger Icon */}
        <button
          onClick={() => {
            // console.log('Humburgeris clciked', isSidebarOpen)
            setIsSidebarOpen(prev => !prev)
          }}
        >
          <Image
            src='/images/hamburger-menu.svg'
            alt='Menu'
            width={20}
            height={20}
          />
        </button>
        {isSidebarOpen && user && (
          <Portal>
            <div className='fixed inset-0 z-[99999]'>
              <MobileSidebar
                isSidebarOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
                remainingCredits={
                  creditUsage?.available || creditsSummary?.remaining
                }
                planName={creditsSummary?.plan_name}
                nextChargeDate={creditsSummary?.next_charge_date}
                user={user}
              />
            </div>
          </Portal>
        )}
      </div>
    )
  }

  return (
    <div
      className={`w-full border-b ${isDarkMode ? 'border-gray-800 bg-heading-black' : 'border-gray-200 bg-white'}`}
    >
      <div className='mx-auto flex h-16 items-center px-8 md:px-12 lg:px-16'>
        {/* Left Section */}
        <div className='flex items-center'>
          {isDarkMode ? (
            <>
              <button onClick={() => router.push('/ai-design-center/main')}>
                <Image
                  src='/images/back-icon.svg'
                  alt='Back'
                  width={24}
                  height={24}
                />
              </button>
              <Link className='ml-6 flex' href='/ai-design-center/main'>
                <Image
                  src={
                    isMobile
                      ? '/images/AiLogoWithoutText.svg'
                      : '/images/walter-logo.svg'
                  }
                  alt='Walter'
                  width={32}
                  height={32}
                />
                <div className='ml-6 mr-4 border-l border-[#2D3239] pl-4 text-[18px] font-bold leading-[28px] text-white'>
                  Waltz AI Builder
                </div>
              </Link>
            </>
          ) : (
            <button onClick={() => handleBackClick()}>
              <Image
                src={
                  isMobile
                    ? '/images/AiLogoWithoutText.svg'
                    : '/images/ai-design-center-logo.svg'
                }
                alt='Waltz AI'
                width={108}
                height={40}
                className={'h-[30px] w-[108px] md:h-[40px] md:w-[150px]'}
                style={{ objectFit: 'contain' }}
                priority
              />
            </button>
          )}
        </div>

        {!isMobile && !isChatbotOpen && !isDarkMode && (
          <div className="relative flex-1 flex">
            <div className="absolute left-[62%] top-1/2 -translate-x-1/2 -translate-y-1/2 z-0">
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
          </div>
          </div>
        )}

        {/* Right Section */}
        <div
          className={`flex items-center gap-6 ${isMobile ? 'flex w-full justify-end gap-8' : 'ml-auto'}`}
        >
          {/* Upgrade button for non-Pro users */}
          {!isPro && !isMobile && (
            <button
              className='mr-2 flex items-center gap-2 rounded-full border border-[#FE6434] bg-white px-4 py-2 transition-colors duration-150 hover:bg-[#FFF0EB]'
              onClick={() => setProModalOpen(true)}
            >
              <Image
                src='/images/proplan/upgrade.svg'
                alt='Upgrade'
                width={20}
                height={20}
              />
              <span className='text-sm font-semibold text-[#FE6434]'>
                Upgrade
              </span>
            </button>
          )}
          {/* Score */}
          <Popover open={isCreditPopupOpen}>
            <PopoverTrigger asChild>
              <div
                className={`rounded-[3rem] ${isDarkMode ? '' : 'hover:bg-[#E3E5E8]'} cursor-pointer`}
                onClick={handleToggle}
              >
                <Button
                  variant='clear'
                  className='flex items-center bg-transparent px-3 py-2'
                >
                  <Image
                    src='/images/CreditsIconFill.svg'
                    alt='Credits Image'
                    width={15}
                    height={15}
                    className='h-[15px] w-[15px] object-cover'
                  />
                  <p className='pl-2 text-[14px] font-semibold leading-[24px] text-[#5C6167]'>
                    {creditUsage?.available || creditsSummary?.remaining}
                  </p>
                </Button>
              </div>
            </PopoverTrigger>
            <PopoverContent
              align='start'
              className={`mt-2 flex w-[calc(100vw-2.5rem)] ${isDarkMode && 'bg-gray-800'} mx-7 rounded-2xl border-0 p-4 [box-shadow:-4px_4px_7px_rgba(0,0,0,0.1),2px_-2px_5px_rgba(0,0,0,0.05)] md:max-w-[350px]`}
            >
              <div className='flex w-full flex-col gap-2'>
                <p
                  className={`text-[16px] font-semibold leading-[24px] ${isDarkMode && 'text-gray-0'}`}
                >
                  {creditsSummary?.plan_name}
                </p>
                <div className='flex h-12 w-full items-center justify-between rounded-lg bg-[#FFF0EB] px-2'>
                  <div className='flex gap-1'>
                    <Image
                      src='/images/CreditsIconHollow.svg'
                      alt='Credits Image'
                      width={15}
                      height={15}
                      className='h-[15px] w-[15px] object-cover'
                    />
                    <p className='pl-2 text-[12px] leading-[18px] text-[#FE6434]'>
                      {creditUsage?.available || creditsSummary?.remaining}{' '}
                      available credits
                    </p>
                  </div>
                  <Button
                    onClick={handleGetMoreCredit}
                    variant='clear'
                    className='rounded-[3rem] bg-[#FE6434] px-4 py-2 text-[12px] font-semibold leading-[20px] text-white'
                  >
                    Get More
                  </Button>
                </div>
                <p
                  className={`text-[12px] leading-[18px] ${isDarkMode ? 'text-[#9A9A9A]' : 'text-[#5C6167]'}`}
                >
                  Use them to create, design and edit with Walter. Walter
                  credits will be renewed in {daysUntilBilling} days.
                </p>
              </div>
            </PopoverContent>
          </Popover>
          {/* TODO: Hide Language Dropdown Until Multi-Language Support Is Available */}
          {/* <div className='hidden h-full items-center md:flex'>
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
          </div> */}
          {isMobile ? (
            <>
              {/* Ask Walter button (mobile only) */}
              {!isAskWalterHidden && (
                <button
                  className={`flex items-center gap-2 rounded-[28px] border-2 border-red-500 ${walterButtonStyles} px-5 py-2 text-sm font-medium hover:opacity-90`}
                  onClick={() => setIsChatbotOpen(true)}
                >
                  <Image
                    src={'/images/walter-logo.png'}
                    alt='Walter Logo'
                    width={30}
                    height={30}
                  />
                </button>
              )}
              <div className='order-4'>
                <button
                  className='flex h-full items-center'
                  onClick={() => setIsSidebarOpen(prev => !prev)}
                >
                  <Image
                    src={'/images/hamburger-menu.svg'}
                    alt='Menu'
                    className='h-5 w-5'
                    width={10}
                    height={10}
                  />
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Notification */}
              {isDarkMode && (
                <button className='flex items-center justify-center hover:opacity-80'>
                  <Image
                    src='/images/Notification.svg'
                    alt='Notifications'
                    width={isDarkMode ? 32 : 24}
                    height={isDarkMode ? 32 : 24}
                  />
                </button>
              )}

              {/* Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger className='flex items-center space-x-3 px-2 text-sm'>
                  <div className='flex items-center space-x-3'>
                    {mounted && user?.avatarUrl ? (
                      <div className='relative h-8 w-8 overflow-hidden rounded-full'>
                        <Image
                          src={`${user.avatarUrl}?t=${Date.now()}`}
                          alt='User avatar'
                          fill
                          className='object-cover'
                          unoptimized
                        />
                      </div>
                    ) : (
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-full ${isDarkMode ? 'bg-primary-900 text-primary-500' : 'bg-[#FFF0EB] text-[#FE6434]'} text-sm font-medium`}
                      >
                        {mounted && user?.email?.[0]?.toUpperCase()}
                      </div>
                    )}
                    <span
                      className={`font-inter text-[14px] font-semibold leading-[22px] ${isDarkMode ? 'text-white' : 'text-[#5C6167]'}`}
                    >
                      {mounted && user?.email?.split('@')[0]}
                    </span>
                    <ChevronDown
                      className={`h-6 w-6 ${isDarkMode ? 'text-gray-40' : 'text-gray-500'}`}
                    />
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
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          )}
        </div>
      </div>
      {isSidebarOpen && user && (
        <MobileSidebar
          isSidebarOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          remainingCredits={creditUsage?.available || creditsSummary?.remaining}
          planName={creditsSummary?.plan_name}
          nextChargeDate={creditsSummary?.next_charge_date}
          user={user}
        />
      )}
      <ChatbotWrapper isOpen={isChatbotOpen} setIsOpen={setIsChatbotOpen} />
      {/* {isMobile && (
        <MobileSidebar
          user={user!}
          isSidebarOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          remainingCredits={creditsSummary?.remaining}
          planName={creditsSummary?.plan_name}
          nextChargeDate={creditsSummary?.next_charge_date}
        />
      )} */}
      <ProModal
        open={proModalOpen}
        onOpenChange={setProModalOpen}
        redirectURL={redirectURL}
        title='Upgrade to Pro'
        imageSrc='/images/proplan/CustomProPlanModalImage.png'
      />
    </div>
  )
}
