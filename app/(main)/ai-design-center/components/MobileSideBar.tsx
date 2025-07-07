'use client'
import React, { useCallback, useEffect, useState } from 'react'
import { ISidebarLink } from '../lib/types'
import { aiDesignCenterLinks } from '../lib/constants'
import { ChevronDown, ChevronRight, LogOut, X, Settings, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import Image from 'next/image'
import {
    Popover,
    PopoverTrigger,
    PopoverContent
} from '@/components/ui/popover'
import Button from '@/components/ui/Button'
import { User } from '@prisma/client'
import { signOut } from '@/lib/auth-service'
import { DEFAULT_SUBACCOUNT_ID, DEFAULT_LANDING_ID } from '@/utils/constants'
import { WALTER_CHAT_MESSAGE_KEY } from '@/components/shared/chatbox/constants'
import { ProModal } from '@/components/shared/ProModal'
import { useSubscription } from '@/context/subscription-context/SubscriptionContext'

export default function MobileSidebar({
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
    const { plan } = useSubscription()
    const isPro = plan && plan.toLowerCase().includes('pro')
    const [proModalOpen, setProModalOpen] = useState(false)
    const redirectURL =
        typeof window !== 'undefined' ? window.location.pathname : ''
    

    const toggleMenu = (id: string) => {
        if (!openMenus[id]) {
            setOpenMenus(prev => ({ ...prev, [id]: true }))
        } else {
            setOpenMenus(prev => ({ ...prev, [id]: false }))
        }
    }

    const handleSelect = useCallback((id: string | null) => {
        setSelectedLink(id)
    }, [])

    const navigateToProfile = () => {
        router.push('/settings/profile')
    }

    const getFullPath = useCallback(
        (link: ISidebarLink) => {
            if (link.path.startsWith('/ai-design-center')) {
                return link.path
            }

            if (link.path === '/') {
                return link.path
            }

            if (!link.path.startsWith('/')) {
                return `/${link.path}`
            }

            return link.path
        },
        []
    )

    const isLinkActive = useCallback(
        (linkPath: string | undefined) => {
            if (!linkPath) return false

            const currentPath = pathname.toLowerCase()
            const targetPath = linkPath.toLowerCase()

            const specialPaths: Record<string, (path: string) => boolean> = {
                '/': () => currentPath === '/',
                '/ai-design-center/main': (path) => path.includes('ai-design-center/main'),
                '/ai-design-center/generate-image': (path) => path.includes('generate-image'),
                '/ai-design-center/manage-assets': (path) => path.includes('manage-assets')
            }

            return specialPaths[targetPath]?.(currentPath) || currentPath.includes(targetPath)
        },
        [pathname]
    )

    const handleSignOut = async () => {
        setIsLoggingOut(true)
        localStorage.removeItem('landingPage')
        localStorage.removeItem(WALTER_CHAT_MESSAGE_KEY)
        await signOut()
        setIsLoggingOut(false)
        router.push('/agency/signin')
    }

    const isExactPathActive = useCallback(
        (path: string | undefined) => {
            if (!path) return false
            return pathname === `/${path}`
        },
        [pathname]
    )

    useEffect(() => {
        const initialOpenMenus: Record<string, boolean> = {}
        aiDesignCenterLinks.forEach(link => {
            if (pathname.includes(link?.path || '') && link?.subLinks) {
                initialOpenMenus[link?.id] = true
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

    // Recursive function to render links with selected styles
    const renderLinks = (links: ISidebarLink[], level = 0) => {
        return links
            .filter(link => !link.isHeader).map(link => {
                const isOpen = pathname.includes(link?.path || '')
                const isActive = isLinkActive(link?.path)
                const textColorClass =
                    isActive || selectedLink === link?.id
                        ? 'text-[#FE6434]'
                        : 'text-gray-500'
                const renderIcon = (link: ISidebarLink, textColorClass: string) => {
                    if (link.iconFilledUrl || link.iconOutlinedUrl) {
                        return (
                            <Image
                                src={isActive && link.iconFilledUrl ? link.iconFilledUrl : link.iconOutlinedUrl || ''}
                                alt={link.title || 'Icon'}
                                width={20}
                                height={20}
                            />
                        )
                    } else if (link.icon && typeof link.icon === 'string') {
                        return (
                            <Image
                                src={link.icon}
                                alt="AI Design Center Logo"
                                width={24}
                                height={24}
                            />
                        )
                    }
                    return <div className={`h-5 w-5 ${textColorClass}`} />
                }

                // Then in your render method:
                { renderIcon(link, textColorClass) }



                return (
                    <div key={link?.id} className={`pl-[${level * 4}px] mt-2`}>
                        <div
                            className={`flex cursor-pointer items-center gap-4 px-3 py-2.5 ${isOpen || selectedLink === link?.id ? 'rounded-[12px] bg-[#FE6434] bg-opacity-10' : 'bg-white'} `}
                        >
                            {link?.subLinks ? (
                                <div className='flex w-full items-center gap-4'>
                                    <div
                                        onClick={e => {
                                            e.preventDefault()
                                            handleSelect(link?.id)
                                        }}
                                        className='flex w-full items-center justify-between gap-4 text-left'
                                    >
                                        <Link
                                            href={link?.path}
                                            className='flex flex-1 items-center gap-4'
                                        >
                                            {renderIcon(link, textColorClass)}
                                            <span className='text-sm font-medium text-gray-500'>
                                                {link?.title}
                                            </span>
                                        </Link>
                                        {openMenus[link?.id] ? (
                                            <button
                                                onClick={e => {
                                                    e.stopPropagation()
                                                    toggleMenu(link?.id)
                                                    handleSelect(null)
                                                }}
                                                className='focus:outline-none'
                                            >
                                                <ChevronDown className={textColorClass} />
                                            </button>
                                        ) : (
                                            <button
                                                onClick={e => {
                                                    e.stopPropagation()
                                                    toggleMenu(link?.id)
                                                    handleSelect(link?.id)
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
                                >
                                    <div
                                        onClick={() => handleSelect(link?.id)}
                                        className='flex items-center gap-4'
                                    >
                                        {renderIcon(link, textColorClass)}
                                        <span className={`text-sm font-medium ${textColorClass}`}>
                                            {link?.title}
                                        </span>
                                    </div>
                                </Link>
                            )}
                        </div>
                        {link?.subLinks && (
                            <div
                                className={`transition-max-height overflow-hidden duration-300 ease-in-out`}
                                style={{
                                    maxHeight: openMenus[link?.id] ? '1000px' : '0' // Adjust 1000px based on content height
                                }}
                            >
                                <div className='pl-[37px]'>
                                    {link?.subLinks.map(sublink => {
                                        const isSubLinkActive = isExactPathActive(sublink?.path)
                                        const subLinkTextColor = isSubLinkActive
                                            ? 'text-[#FE6434]'
                                            : 'text-gray-500'
                                        return (
                                            <div key={sublink?.id} className='mt-2'>
                                                <div className='flex cursor-pointer items-center gap-4 px-3 py-2.5'>
                                                    <Link
                                                        href={getFullPath(sublink)}
                                                        className='flex items-center gap-4'
                                                    >
                                                        <div className='flex items-center gap-4'>
                                                            {sublink?.icon
                                                                ? React.createElement(sublink?.icon, {
                                                                    className: `h-5 w-5 ${subLinkTextColor}`
                                                                })
                                                                : null}
                                                            <span
                                                                className={`text-sm font-medium ${subLinkTextColor}`}
                                                            >
                                                                {sublink?.title}
                                                            </span>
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

    const handleBackClick = (): void => {
        router.push(`/subaccount/${DEFAULT_SUBACCOUNT_ID}/landings/${DEFAULT_LANDING_ID}/landings`)
    }
   
    return (
        <aside
            className={`fixed left-0 top-0 z-999 flex h-full w-full flex-col bg-white p-6 transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
            style={{
                zIndex : 999
            }}
        >
            <div className='mb-7 flex w-full items-center justify-between'>
                <Link href='/' className='flex h-full w-fit items-center'>
                    <Image
                        src={'/images/AiLogoWithoutText.svg'}
                        alt='Waltz'
                        width={32} height={32}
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
                <button
                    onClick={handleBackClick}
                    className='font-inter flex items-center gap-3 rounded-[8px] py-2.5 px-3 text-[13px] font-semibold text-gray-700 hover:bg-gray-50 justify-center'
                >
                    <ArrowLeft className='h-5 w-5' />
                    <span className='capitalize'>Back to Waltz</span>
                </button>
                {renderLinks(aiDesignCenterLinks)}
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
                            className='mt-2 flex md:w-[340px] w-[calc(100vw-2.5rem)] mx-7 md:mx-0 rounded-2xl border-0 md:p-6 p-4 [box-shadow:-4px_4px_7px_rgba(0,0,0,0.1),2px_-2px_5px_rgba(0,0,0,0.05)]'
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
                            className='mr-2 w-32 flex items-center gap-2 rounded-full border border-[#FE6434] bg-white px-4 py-2 transition-colors duration-150 hover:bg-[#FFF0EB]'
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
                            onClick={navigateToProfile}
                            disabled={isLoggingOut}
                        >
                            <Settings className='h-[18px] w-[18px] text-gray-500' />
                            <p>Profile Settings</p>
                        </button>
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
