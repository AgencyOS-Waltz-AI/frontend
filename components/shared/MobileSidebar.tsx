'use client'
import React, { useCallback, useEffect, useState } from 'react'
import { ISidebarLink } from '@/types/projectTypes'
import { sidebarLinks } from '@/utils/constants'
import { ChevronDown, ChevronRight, LogOut, X } from 'lucide-react'
import Link from 'next/link'
import { useParams, usePathname, useRouter } from 'next/navigation'
import Image from 'next/image'
import {
  Popover,
  PopoverTrigger,
  PopoverContent
} from '@/components/ui/popover'
import Button from '@/components/ui/Button'
import { User } from '@/types/user'
import { signOut } from '@/lib/auth-service'
import { UpgradeIconIfNeeded } from '@/components/ui/UpgradeIconIfNeeded'
import { useSubscription } from '@/context/subscription-context/SubscriptionContext'
import { ProModal } from './ProModal'
import { WALTER_CHAT_MESSAGE_KEY } from './chatbox/constants'

export default function Sidebar({
  isSidebarOpen,
  onClose,
  remainingCredits,
  planName,
  nextChargeDate,
  user
}: {
  user: User
  isSidebarOpen: boolean
  onClose: () => void
  remainingCredits?: number
  planName?: string
  nextChargeDate?: string
}) {
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({})
  const [selectedLink, setSelectedLink] = useState<string | null>(null)
  const [isLoggingOut, setIsLoggingOut] = useState<boolean>(false)
  const pathname = usePathname()
  const router = useRouter()
  const params = useParams()
  const { plan } = useSubscription()
  const isPro = plan && plan.toLowerCase().includes('pro')
  const [proModalOpen, setProModalOpen] = useState(false)
  const redirectURL =
    typeof window !== 'undefined' ? window.location.pathname : ''

  const handleSelect = useCallback((id: string | null) => {
    setSelectedLink(id)
  }, [])

  const navigateToProfile = () => {
    router.push('/settings/profile')
  }

  const getFullPath = useCallback(
    (link: ISidebarLink) => {
      const defaultAgencyId = '79baa551-5d1c-4637-a3ba-9ab274381a31'
      const defaultSubAccountId = '79baa551-5d1c-4637-a3ba-9ab274381a31'
      const defaultLandingId = 'e64ca8b5-9a28-4573-a5fa-77c661bc483f'

      if (link.path === 'dashboard') {
        return `/agency/${params.agencyId || defaultAgencyId}/dashboard`
      }

      if (link.path === 'assets' || link.path?.startsWith('assets/')) {
        const basePath = `/subaccount/${params.subAccountId || defaultSubAccountId}/landings/${params.landingId || defaultLandingId}/assets`
        return link.path === 'assets'
          ? basePath
          : `${basePath}/${link.path.split('/')[1]}`
      }

      if (
        link.path === 'image-assets' ||
        link.path?.startsWith('image-assets/')
      ) {
        const basePath = `/subaccount/${params.subAccountId || defaultSubAccountId}/landings/${params.landingId || defaultLandingId}/image-assets`
        return link.path === 'image-assets'
          ? basePath
          : `${basePath}/${link.path.split('/')[1]}`
      }

      if (link.path === 'analytics' || link.path?.startsWith('analytics/')) {
        const basePath = `/subaccount/${params.subAccountId || defaultSubAccountId}/landings/${params.landingId || defaultLandingId}/analytics`
        return link.path === 'analytics'
          ? basePath
          : `${basePath}/${link.path.split('/')[1]}`
      }

      if (link.path === 'landings') {
        return `/subaccount/${params.subAccountId || defaultSubAccountId}/landings/${params.landingId || defaultLandingId}/landings`
      }

      if (link.path === 'settings') {
        return `/settings`
      }

      return `/${link.path}`
    },
    [params]
  )

  const isLinkActive = useCallback(
    (linkPath: string | undefined) => {
      if (!linkPath) return false
      if (linkPath === 'landings') {
        return pathname.includes(linkPath) && !pathname.includes('image-assets')
      }
      if (linkPath === 'image-assets') {
        return pathname.includes('image-assets')
      }
      if (linkPath.startsWith('crm')) {
        return pathname.includes('crm')
      }
      return pathname.includes(linkPath)
    },
    [pathname]
  )

  const isSubLinkExactlyActive = useCallback(
    (subLink: ISidebarLink) => {
      const fullPath = getFullPath(subLink)
      return pathname === fullPath
    },
    [pathname, getFullPath]
  )

  const handleSignOut = async () => {
    setIsLoggingOut(true)
    localStorage.removeItem('landingPage')
    localStorage.removeItem(WALTER_CHAT_MESSAGE_KEY)
    await signOut()
    setIsLoggingOut(false)
    router.push('/agency/signin')
  }

  useEffect(() => {
    const initialOpenMenus: Record<string, boolean> = {}
    sidebarLinks.forEach(link => {
      if (link.subLinks && link.subLinks.length > 0) {
        const anySubActive = link.subLinks.some(subLink => {
          if (typeof subLink.path === 'string') {
            return (
              pathname === `/${subLink.path}` || pathname.includes(subLink.path)
            )
          }
          return false
        })
        if (anySubActive) {
          initialOpenMenus[link.id] = true
        }
      } else if (
        typeof link.path === 'string' &&
        (pathname === `/${link.path}` || pathname.includes(link.path))
      ) {
        initialOpenMenus[link.id] = true
      }
    })
    setOpenMenus(initialOpenMenus)
  }, [pathname])

  const calculateDaysUntilNextBilling = (nextChargeDate: string) => {
    if (!nextChargeDate) return 0
    try {
      const today = new Date()
      const nextBillingDate = new Date(nextChargeDate)
      if (isNaN(nextBillingDate.getTime())) return null
      const diffTime = nextBillingDate.getTime() - today.getTime()
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      return diffDays < 0 ? 0 : diffDays
    } catch (error) {
      console.error('Error calculating next billing date:', error)
      return null
    }
  }

  const daysUntilBilling =
    nextChargeDate && nextChargeDate !== undefined
      ? calculateDaysUntilNextBilling(nextChargeDate)
      : 0

  const handleGetMoreCredit = () => {
    router.push('/settings/workspace?view=credits')
  }

  const handleMainMenuClick = (link: ISidebarLink) => {
    if (link.subLinks && link.subLinks.length > 0) {
      setOpenMenus({ [link.id]: true })
      const firstSubLink = link.subLinks[0]
      if (firstSubLink) {
        router.push(getFullPath(firstSubLink))
        onClose()
      }
    } else {
      setOpenMenus({ [link.id]: true })
      router.push(getFullPath(link))
      onClose()
    }
    setSelectedLink(link.id)
  }

  // Recursive function to render links with selected styles
  const renderLinks = (links: ISidebarLink[], level = 0) => {
    return links.map(link => {
      const isOpen = openMenus[link.id]
      const isActive = isLinkActive(link.path)
      const textColorClass =
        isActive || selectedLink === link?.id
          ? 'text-[#FE6434]'
          : 'text-gray-500'

      const renderIcon = () => {
        if (link.iconOutlinedUrl && link.iconFilledUrl) {
          // Use filled icon if active, otherwise use outlined icon
          const iconUrl =
            isActive || selectedLink === link?.id
              ? link.iconFilledUrl
              : link.iconOutlinedUrl
          return (
            <Image
              src={iconUrl}
              alt={`${link.title} icon`}
              width={20} // Adjust size as needed
              height={20} // Adjust size as needed
              className={`h-5 w-5 ${textColorClass}`}
            />
          )
        } else if (link.icon) {
          return React.createElement(link.icon, {
            className: `h-5 w-5 ${textColorClass}`
          })
        }
        return null
      }

      return (
        <div key={link?.id} className={`pl-[${level * 4}px] mt-2`}>
          <div
            className={`flex cursor-pointer items-center gap-4 px-3 py-2.5 ${isOpen || selectedLink === link?.id ? 'rounded-[12px] bg-[#FE6434] bg-opacity-10' : 'bg-white'} `}
          >
            {link.subLinks ? (
              <div className='flex w-full items-center gap-4'>
                <div
                  onClick={e => {
                    e.preventDefault()
                    handleMainMenuClick(link)
                  }}
                  className='flex w-full items-center justify-between gap-4 text-left'
                >
                  <span className='flex flex-1 items-center gap-4'>
                    {renderIcon()}
                    <span className='text-sm font-medium text-gray-500'>
                      {link.title}
                    </span>
                  </span>
                  {isOpen ? (
                    <button
                      onClick={e => {
                        e.stopPropagation()
                        setOpenMenus(prev => ({ ...prev, [link.id]: false }))
                        setSelectedLink(null)
                      }}
                      className='focus:outline-none'
                    >
                      <ChevronDown className={textColorClass} />
                    </button>
                  ) : (
                    <button
                      onClick={e => {
                        e.stopPropagation()
                        setOpenMenus(prev => ({ ...prev, [link.id]: true }))
                      }}
                      className='focus:outline-none'
                    >
                      <ChevronRight className={textColorClass} />
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <Link
                href={getFullPath(link)}
                className='flex items-center gap-4'
                onClick={() => handleSelect(link?.id)}
              >
                <div className='flex items-center gap-4'>
                  {renderIcon()}
                  <span className={`text-sm font-medium ${textColorClass}`}>
                    {link.title}
                  </span>
                </div>
              </Link>
            )}
          </div>
          {link.subLinks && (
            <div
              className={`transition-max-height overflow-hidden duration-300 ease-in-out`}
              style={{
                maxHeight: isOpen ? '1000px' : '0'
              }}
            >
              <div className='pl-[37px]'>
                {link.subLinks.map(subLink => {
                  const isSubLinkActive = isSubLinkExactlyActive(subLink)
                  const subLinkTextColor = isSubLinkActive
                    ? 'text-[#FE6434]'
                    : 'text-gray-500'
                  return (
                    <div key={subLink.id} className='mt-2'>
                      <div className='flex w-full cursor-pointer items-center gap-4 px-3 py-2.5'>
                        <Link
                          href={getFullPath(subLink)}
                          className={` ${
                            isSubLinkActive
                              ? `rounded-[10px] bg-[#FFF0EB] p-2`
                              : ''
                          } flex w-full items-center gap-4 text-[#5C6167]`}
                          onClick={() => {
                            onClose()
                          }}
                        >
                          <div className='flex w-full items-center gap-4'>
                            {subLink.icon
                              ? React.createElement(subLink.icon, {
                                  className: `h-5 w-5 ${subLinkTextColor}`
                                })
                              : null}
                            <span
                              className={`w-full text-sm font-medium text-[#5C6167]`}
                            >
                              {subLink.title}
                            </span>
                            <UpgradeIconIfNeeded title={subLink.title} />
                          </div>
                        </Link>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      )
    })
  }

  return (
    <aside
      className={`fixed left-0 top-0 z-50 flex h-full w-full flex-col bg-white p-6 transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
    >
      <div className='mb-7 flex w-full items-center justify-between'>
        <Link href='/' className='flex h-full w-fit items-center'>
          <Image
            src={'/images/AiLogoWithoutText.svg'}
            alt='Waltz'
            width={108}
            height={40}
            className={'w-[65px]'}
            style={{ objectFit: 'contain' }}
            priority
          />
        </Link>
        <button onClick={onClose}>
          <X className='text-gray-500' size={26} />
        </button>
      </div>
      <div className='flex-1 overflow-scroll'>
        {renderLinks(sidebarLinks)}
        {remainingCredits !== null && remainingCredits !== undefined && (
          <Popover>
            <PopoverTrigger asChild>
              <div className='mt-2 flex items-center justify-center rounded-full border border-gray-100'>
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
                  Use them to create, design and edit with Walter. Walter
                  credits will be renewed in {daysUntilBilling} days.
                </p>
              </div>
            </PopoverContent>
          </Popover>
        )}
      </div>
      <div className='mt-4 border-t border-t-gray-50 pb-2 pt-4'>
        {user ? (
          <div className='flex flex-col gap-5' onClick={navigateToProfile}>
            <div className='my-auto flex items-center space-x-3'>
              {user?.avatarUrl ? (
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
                <div className='flex h-8 w-8 items-center justify-center rounded-full bg-[#FE6434] bg-opacity-10 text-sm font-medium text-[#FE6434]'>
                  {user?.email?.[0]?.toUpperCase()}
                </div>
              )}
              <span className='text-sm font-medium text-[#646363]'>
                {user?.email?.split('@')[0]}
              </span>
            </div>
            {!isPro && (
              <button
                className='mr-2 flex w-32 items-center gap-2 rounded-full border border-[#FE6434] bg-white px-4 py-2 transition-colors duration-150 hover:bg-[#FFF0EB]'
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
            <button
              className='flex items-center gap-3 text-sm text-gray-700 hover:bg-orange-100'
              onClick={handleSignOut}
              disabled={isLoggingOut}
            >
              <LogOut className='h-[18px] w-[18px] text-gray-500' />
              <p>Sign out</p>
            </button>
          </div>
        ) : (
          <>{/* No User - Guest controls */}</>
        )}
      </div>
      <ProModal
        open={proModalOpen}
        onOpenChange={setProModalOpen}
        redirectURL={redirectURL}
        title='Upgrade to Pro'
        imageSrc='/images/proplan/CustomProPlanModalImage.png'
      />
    </aside>
  )
}
