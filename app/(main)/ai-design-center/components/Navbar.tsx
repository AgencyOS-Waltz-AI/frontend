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
import { useCreditUsage } from '@/hooks/useCreditUsage'
export default function Navbar() {
  const router = useRouter()
  const pathname = usePathname()
  const [isLoggingOut, setIsLoggingOut] = useState<boolean>(false)
  const [user, setUserData] = useState<User | null>(null)
  const [mounted, setMounted] = useState(false)
  const { creditsSummary, fetchCreditsSummary } = useCredits();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const isMobile = useIsMobile()
  const { creditUsage, isConnected } = useCreditUsage()

  useEffect(() => {
    setMounted(true)
    const user = getUserData()
    setUserData(user)
  }, [])

  useEffect(() => {
    if (user) {
      fetchCreditsSummary();
    }
  }, [user]);

  const handleSignOut = async () => {
    setIsLoggingOut(true)
    localStorage.removeItem('waltz-chat-messages')
    await signOut()
    setIsLoggingOut(false)
    router.push('/agency/signin')
  }

  // Determine mode based on pathname
  const isDarkMode = pathname === '/ai-design-center/generate-image'
  const isAskWalterHidden = ['/ai-design-center/generate-image', '/ai-design-center/image-editor'].includes(pathname)

  return (
    <div className={`w-full border-b ${isDarkMode ? 'border-gray-800 bg-heading-black' : 'border-gray-200 bg-white'}`}>
      <div className='mx-auto flex h-16 items-center px-6'>
        {/* Left Section */}
        <div className='flex items-center'>
          {isDarkMode ? (
            <>
              <button onClick={() => router.push('/ai-design-center/main')}>
                <Image src='/images/back-icon.svg' alt='Back' width={24} height={24} />
              </button>
              <Link className='ml-6 flex' href='/ai-design-center/main'>
                <Image
                  src={isMobile ? '/images/AiLogoWithoutText.svg' : '/images/walter-logo.svg'}
                  alt='Walter' width={32} height={32} />
                <div className='ml-6 mr-4 border-l border-[#2D3239] pl-4 text-[18px] font-bold leading-[28px] text-white'>
                  Waltz AI Builder
                </div>
              </Link>
            </>
          ) : (
            <Link href='/ai-design-center/main'>
              <Image
                src={isMobile ? '/images/AiLogoWithoutText.svg' : '/images/ai-design-center-logo.svg'}
                alt='Waltz AI'
                width={108}
                height={40}
                className={'h-[30px] w-[108px] md:h-[40px] md:w-[150px]'}
                style={{ objectFit: 'contain' }}
                priority
              />
            </Link>
          )}
        </div>

        {/* Right Section */}
        <div className={`flex items-center gap-6 ${isMobile ? 'w-full flex justify-between' : 'ml-auto'}`}>
          {/* Score */}
          <div className='flex items-center gap-2'>
            <span className='flex items-center'>
              <svg width='20' height='20' viewBox='0 0 20 20' fill='none'>
                <path d='M12.5 12.5C12.5 15.2616 10.2614 17.5 7.5 17.5C4.73858 17.5 2.5 15.2616 2.5 12.5C2.5 9.73874 4.73858 7.5 7.5 7.5C10.2614 7.5 12.5 9.73874 12.5 12.5Z' fill='#FE6434' />
                <path d='M13.2826 13.2726C15.6723 12.897 17.5 10.8287 17.5 8.3335C17.5 5.57207 15.2614 3.3335 12.5 3.3335C10.3205 3.3335 8.46664 4.72804 7.78215 6.67353C10.8728 6.82072 13.3333 9.37309 13.3333 12.5C13.3333 12.762 13.3161 13.0199 13.2826 13.2726Z' fill='#FE6434' />
              </svg>
              <span className={`${isDarkMode ? 'text-white' : ''}`}>{creditUsage?.available || creditsSummary?.remaining}</span>
            </span>
          </div>
          {isMobile ? (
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
          ) : (
            <>
              {/* Ask Walter button */}
              {!isAskWalterHidden && (
                <button
                  className='flex items-center gap-2 rounded-[28px] px-5 py-2 text-sm font-medium hover:opacity-90'
                  onClick={() => router.push('/ai-design-center/generate-image')}
                >
                  <svg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20' fill='none'>
                    <path d='M6.64898 2.23439C6.3688 1.47721 5.29787 1.47721 5.01769 2.23439L4.62984 3.28252C4.54175 3.52057 4.35406 3.70826 4.11601 3.79635L3.06788 4.18419C2.31071 4.46437 2.31071 5.53531 3.06788 5.81549L4.11601 6.20333C4.35406 6.29142 4.54175 6.47911 4.62984 6.71716L5.01768 7.76529C5.29787 8.52246 6.3688 8.52247 6.64898 7.76529L7.03682 6.71716C7.12491 6.47911 7.3126 6.29142 7.55066 6.20333L8.59879 5.81549C9.35596 5.53531 9.35596 4.46437 8.59878 4.18419L7.55066 3.79635C7.3126 3.70826 7.12491 3.52057 7.03682 3.28252L6.64898 2.23439Z' fill='url(#paint0_linear)' />
                    <path d='M13.6127 6.89795C13.0873 5.47825 11.0793 5.47824 10.554 6.89795L9.82679 8.86319C9.66162 9.30954 9.30971 9.66146 8.86336 9.82663L6.89811 10.5538C5.47841 11.0792 5.47841 13.0872 6.89811 13.6125L8.86335 14.3397C9.3097 14.5049 9.66162 14.8568 9.82679 15.3032L10.554 17.2684C11.0793 18.6881 13.0873 18.6881 13.6127 17.2684L14.3399 15.3032C14.505 14.8568 14.857 14.5049 15.3033 14.3397L17.2686 13.6125C18.6883 13.0872 18.6883 11.0792 17.2686 10.5538L15.3033 9.82663C14.857 9.66146 14.505 9.30954 14.3399 8.86319L13.6127 6.89795Z' fill='url(#paint1_linear)' />
                  </svg>
                  <span className='bg-gradient-to-r from-[#5477CA] to-[#E231D3] bg-clip-text text-transparent'>Ask Walter</span>
                </button>
              )}

              {/* Notification */}
              <button className='flex items-center justify-center hover:opacity-80'>
                <Image src='/images/Notification.svg' alt='Notifications' width={isDarkMode ? 32 : 24} height={isDarkMode ? 32 : 24} />
              </button>

              {/* Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger className={`flex items-center space-x-3 px-2 text-sm ${!isDarkMode ? 'hover:bg-gray-50' : ''}`}>
                  <div className='flex items-center space-x-3'>
                    {mounted && user?.avatarUrl ? (
                      <div className='relative h-8 w-8 overflow-hidden rounded-full'>
                        <Image src={`${user.avatarUrl}?t=${Date.now()}`} alt='User avatar' fill className='object-cover' unoptimized />
                      </div>
                    ) : (
                      <div className='flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF0EB] text-sm font-medium text-[#FE6434]'>
                        {mounted && user?.email?.[0]?.toUpperCase()}
                      </div>
                    )}
                    <span className={`font-inter text-[14px] font-semibold leading-[22px] ${isDarkMode ? 'text-white' : 'text-[#5C6167]'}`}>
                      {mounted && user?.email?.split('@')[0]}
                    </span>
                    <ChevronDown className={`h-6 w-6 ${isDarkMode ? 'text-gray-40' : 'text-gray-500'}`} />
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent className='mt-1 w-48 rounded-md border border-gray-200 bg-white shadow-lg'>
                  <DropdownMenuItem className='cursor-pointer px-4 py-2 text-sm text-gray-700 hover:bg-gray-100' onClick={handleSignOut} disabled={isLoggingOut}>
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          )
          }
        </div>
      </div>
      {isSidebarOpen && user && (
        <MobileSidebar isSidebarOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} remainingCredits={creditUsage?.available || creditsSummary?.remaining} planName={creditsSummary?.plan_name}
          nextChargeDate={creditsSummary?.next_charge_date} user={user} />
      )}
    </div>
  )
}