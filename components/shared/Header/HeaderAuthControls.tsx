'use client'

import { useState, useEffect } from 'react'
// import { Bell, Search, ChevronDown } from 'lucide-react'
import { ChevronDown, Settings, LogOut } from 'lucide-react'
import { signOut } from '@/lib/auth-service'
import NewChatbot from '@/components/shared/chatbox/NewChatbot'
import { useSubscription } from '@/context/subscription-context/SubscriptionContext'
import Image from 'next/image'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { User } from '@/types/user'
import {
  Popover,
  PopoverTrigger,
  PopoverContent
} from '@/components/ui/popover'
import Button from '@/components/ui/Button'
import { useRouter } from 'next/navigation'
import { removeUser } from '@/app/(main)/agency/(auth)/helper'
import { useIsMobile } from '@/hooks/use-mobile'
import { ProModal } from '@/components/shared/ProModal'
import { WALTER_CHAT_MESSAGE_KEY } from '../chatbox/constants'

const HeaderAuthControls = ({
  user,
  remainingCredits,
  planName,
  nextChargeDate,
  plan
}: {
  user: User
  remainingCredits?: number | null
  planName?: string
  nextChargeDate?: string
  plan: string
}) => {
  const router = useRouter()
  const [isLoggingOut, setIsLoggingOut] = useState<boolean>(false)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const isPro = plan && plan.toLowerCase().includes('pro')
  const isMobile = useIsMobile()
  const [proModalOpen, setProModalOpen] = useState(false)
  const redirectURL =
    typeof window !== 'undefined' ? window.location.pathname : ''

  const handleSignOut = async () => {
    setIsLoggingOut(true)
    localStorage.removeItem('landingPage')
    localStorage.removeItem('waltz-chat-messages')
    localStorage.removeItem('user')
    localStorage.removeItem(WALTER_CHAT_MESSAGE_KEY)
    await signOut()
    setIsLoggingOut(false)
    router.push('/agency/signin')
  }

  const navigateToProfile = () => {
    router.push('/settings/profile')
  }

  const handleGetMoreCredit = () => {
    router.push('/settings/workspace?view=credits')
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
    nextChargeDate && nextChargeDate !== undefined
      ? calculateDaysUntilNextBilling(nextChargeDate)
      : 0

  return (
    <div className={`flex h-full items-center ${!isMobile ? 'space-x-6' : ''}`}>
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
          <span className='text-sm font-semibold text-[#FE6434]'>Upgrade</span>
        </button>
      )}
      {remainingCredits !== null && remainingCredits !== undefined && (
        <Popover>
          <PopoverTrigger asChild>
            <div className='rounded-[3rem] hover:bg-[#E3E5E8] data-[state=open]:bg-[#E3E5E8]'>
              <Button
                variant='clear'
                className='flex items-center bg-transparent px-5 py-2'
              >
                <Image
                  src='/images/CreditsIconFill.svg'
                  alt='Credits Image'
                  width={15}
                  height={15}
                  className='h-[15px] w-[15px] object-cover'
                />
                <p className='pl-2 text-[14px] font-semibold leading-[24px] text-[#5C6167]'>
                  {remainingCredits}
                </p>
              </Button>
            </div>
          </PopoverTrigger>
          {/* <PopoverContent
            align='start'
            className='mt-2 flex md:w-[340px] w-full  rounded-2xl border-0 p-6 [box-shadow:-4px_4px_7px_rgba(0,0,0,0.1),2px_-2px_5px_rgba(0,0,0,0.05)]'
          > */}
          <PopoverContent
            align='start'
            className='mx-7 mt-2 flex w-[calc(100vw-2.5rem)] rounded-2xl border-0 p-4 [box-shadow:-4px_4px_7px_rgba(0,0,0,0.1),2px_-2px_5px_rgba(0,0,0,0.05)] md:mx-0 md:w-[340px] md:p-6'
          >
            <div className='flex w-full flex-col gap-2'>
              <p className='text-[16px] font-semibold leading-[24px]'>
                {planName}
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
                    {remainingCredits} available credits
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
              <p className='text-[12px] leading-[18px] text-[#5C6167]'>
                Use them to create, design and edit with Walter. Walter credits
                will be renewed in {daysUntilBilling} days.
              </p>
            </div>
          </PopoverContent>
        </Popover>
      )}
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

      {!isMobile && (
        <div className='flex h-full items-center'>
          <DropdownMenu>
            <DropdownMenuTrigger className='flex h-full items-center space-x-3 px-2 text-sm hover:bg-primary-50'>
              <div className='my-auto flex items-center space-x-3'>
                {user?.avatarUrl ? (
                  <div className='relative h-8 w-8 overflow-hidden rounded-full'>
                    <Image
                      key={`avatar-${user.avatarUrl}-${Date.now()}`}
                      src={`${user.avatarUrl.startsWith('http') 
                        ? user.avatarUrl
                        : '/images/defaultAvatar.png'}?v=${Date.now()}`}
                      alt='User avatar'
                      fill
                      className='object-cover'
                      unoptimized
                      priority
                      onError={e => {
                        // Fallback to default avatar on error
                        e.currentTarget.src = '/images/defaultAvatar.png'
                      }}
                    />
                  </div>
                ) : (
                  <div className='flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-sm font-medium text-primary-600'>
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
                className='cursor-pointer px-4 py-2 text-sm text-gray-700 hover:bg-primary-50'
                onClick={navigateToProfile}
              >
                <Settings className='me-1 h-6 w-6 text-gray-500' />
                Profile Settings
              </DropdownMenuItem>
              <DropdownMenuItem
                className='cursor-pointer px-4 py-2 text-sm text-gray-700 hover:bg-primary-50'
                onClick={handleSignOut}
                disabled={isLoggingOut}
              >
                <LogOut className='me-1 h-6 w-6 text-gray-500' />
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
      )}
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

export default HeaderAuthControls
