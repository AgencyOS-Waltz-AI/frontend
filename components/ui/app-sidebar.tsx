'use client'
import React, { useState, useCallback } from 'react'
import { ISidebarLink } from '@/types/projectTypes'
import { sidebarLinks, proModalConfig } from '@/utils/constants'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { useParams, usePathname, useRouter } from 'next/navigation'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  useSidebar
} from '@/components/ui/sidebar'
import { UpgradeIconIfNeeded } from './UpgradeIconIfNeeded'
import { useSubscription } from '@/context/subscription-context/SubscriptionContext'
import { ProModal } from '@/components/shared/ProModal'

export function AppSidebar() {
  const { open } = useSidebar()
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({})
  const params = useParams()
  const pathname = usePathname()
  const router = useRouter()
  const { plan } = useSubscription()
  const isPro = plan && plan.toLowerCase().includes('pro')
  const [proModalOpen, setProModalOpen] = useState(false)
  const [proModalRedirect, setProModalRedirect] = useState('')
  const [proModalDetails, setProModalDetails] = useState({
    title: '',
    imageSrc: ''
  })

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
    (link: ISidebarLink) => {
      const fullPath = getFullPath(link)
      // Check for exact match or if it's the current active section
      return (
        pathname === fullPath ||
        (pathname.startsWith(fullPath) &&
          !pathname.includes('/image-assets') &&
          link.path === 'landings') ||
        (pathname.includes('/image-assets') && link.path === 'image-assets') ||
        pathname.startsWith(fullPath + '/')
      )
    },
    [pathname, getFullPath]
  )

  // Helper for sub-links to determine if exactly active
  const isSubLinkExactlyActive = useCallback(
    (subLink: ISidebarLink) => {
      const fullPath = getFullPath(subLink)
      return pathname === fullPath
    },
    [pathname, getFullPath]
  )

  const handleProSidebarClick = (e: React.MouseEvent, link: ISidebarLink) => {
    if (!isPro && proModalConfig[link.title as keyof typeof proModalConfig]) {
      setProModalRedirect(getFullPath(link))
      setProModalDetails(
        proModalConfig[link.title as keyof typeof proModalConfig]
      )
      setProModalOpen(true)
    }
  }

  const handleProSubSidebarClick = (
    e: React.MouseEvent,
    subLink: ISidebarLink
  ) => {
    if (
      !isPro &&
      proModalConfig[subLink.title as keyof typeof proModalConfig]
    ) {
      setProModalRedirect(getFullPath(subLink))
      setProModalDetails(
        proModalConfig[subLink.title as keyof typeof proModalConfig]
      )
      setProModalOpen(true)
    }
  }

  const handleMainMenuClick = (link: ISidebarLink) => {
    // Only for CRM, Web Pages, Calendar
    const isWebPages = link.title === 'Web Pages'
    const isCalendar = link.title === 'Calendar'
    const isCRM = link.id === 'crm-link'
    if (
      (isCRM || isWebPages || isCalendar) &&
      link.subLinks &&
      link.subLinks.length > 0
    ) {
      // Accordion: open only this menu
      setOpenMenus({ [link.id]: true })
      // Navigate to the first subLink route
      const firstSubLink = link.subLinks[0]
      if (firstSubLink) {
        router.push(getFullPath(firstSubLink))
      }
    } else if (isCRM || isWebPages || isCalendar) {
      // Fallback: open menu, but no subLinks
      setOpenMenus({ [link.id]: true })
      router.push(getFullPath(link))
    }
  }

  const setAccordionMenu = (linkId: string) => {
    setOpenMenus(prev => {
      const newState: Record<string, boolean> = {}
      Object.keys(prev).forEach((id: string) => {
        newState[id] = false
      })
      newState[linkId] = !prev[linkId]
      return newState
    })
  }

  React.useEffect(() => {
    sidebarLinks.forEach(link => {
      if (link.subLinks && link.subLinks.length > 0) {
        const anySubActive = link.subLinks.some(subLink => {
          const fullPath = getFullPath(subLink)
          return pathname === fullPath
        })
        setOpenMenus(prev => {
          if (anySubActive && !prev[link.id]) {
            const newState: Record<string, boolean> = {}
            Object.keys(prev).forEach((id: string) => {
              newState[id] = false
            })
            newState[link.id] = true
            return newState
          }
          return prev
        })
      }
    })
  }, [pathname, getFullPath])

  const renderSidebarItems = (links: ISidebarLink[]) => {
    return links.map(link => {
      const isOpen = !!openMenus[link.id]
      return (
        <SidebarMenuItem key={link.id}>
          <div
            className={`flex items-center ${
              isLinkActive(link) ? 'bg-[#FFF0EB] text-[#5C6167]' : ''
            } ${
              link.id === 'crm-link' ||
              link.title === 'Web Pages' ||
              link.title === 'Calendar'
                ? 'cursor-pointer'
                : ''
            } rounded-lg hover:bg-[#FFF0EB] hover:text-[#5C6167] focus:outline-none focus-visible:outline-none`}
            onClick={() => {
              if (
                link.id === 'crm-link' ||
                link.title === 'Web Pages' ||
                link.title === 'Calendar'
              ) {
                handleMainMenuClick(link)
              }
            }}
          >
            <SidebarMenuButton
              asChild
              className={`py-[22px] ${
                isLinkActive(link) ? 'bg-[#FFF0EB] text-[#5C6167]' : ''
              } hover:bg-[#FFF0EB] hover:text-[#5C6167]`}
            >
              {!isPro &&
              (link.title === 'Journeys' || link.title === 'Custom Fields') ? (
                <button
                  type='button'
                  className='m-0 flex w-full items-center gap-2 border-0 bg-transparent p-0 text-left'
                  onClick={e => handleProSidebarClick(e, link)}
                >
                  {link.icon && (
                    <div
                      className={`flex h-5 w-5 items-center justify-center rounded ${
                        isLinkActive(link) ||
                        link.subLinks?.some(subLink =>
                          isSubLinkExactlyActive(subLink)
                        )
                          ? 'text-[#FE6434]'
                          : ''
                      }`}
                    >
                      {React.createElement(link.icon, {
                        className: `h-5 w-5 ${
                          isLinkActive(link) ||
                          link.subLinks?.some(subLink =>
                            isSubLinkExactlyActive(subLink)
                          )
                            ? 'text-[#FE6434]'
                            : 'text-[#5C6167] group-hover:text-[#5C6167]'
                        }`,
                        style: {
                          color:
                            isLinkActive(link) ||
                            link.subLinks?.some(subLink =>
                              isSubLinkExactlyActive(subLink)
                            )
                              ? '[#FE6434]'
                              : '#5C6167'
                        }
                      })}
                    </div>
                  )}
                  <span
                    className={`${
                      open
                        ? 'visible'
                        : 'hidden group-data-[collapsible=icon]:hidden'
                    } ${
                      isLinkActive(link)
                        ? 'text-[#5C6167]'
                        : 'font-medium text-[#5C6167] group-hover:text-[#5C6167]'
                    }`}
                  >
                    {link.title}
                    <UpgradeIconIfNeeded title={link.title} />
                  </span>
                </button>
              ) : link.id === 'crm-link' ? (
                <button
                  type='button'
                  className='m-0 flex w-full items-center gap-2 border-0 bg-transparent p-0 text-left'
                  // onClick={() => {

                  //   toggleSubmenu(link.id)
                  // }}
                >
                  {link.icon && (
                    <div
                      className={`flex h-5 w-5 items-center justify-center rounded ${
                        isLinkActive(link) ||
                        link.subLinks?.some(subLink =>
                          isSubLinkExactlyActive(subLink)
                        )
                          ? 'text-[#FE6434]'
                          : ''
                      }`}
                    >
                      {React.createElement(link.icon, {
                        className: `h-5 w-5 ${
                          isLinkActive(link) ||
                          link.subLinks?.some(subLink =>
                            isSubLinkExactlyActive(subLink)
                          )
                            ? 'text-[#FE6434]'
                            : 'text-[#5C6167] group-hover:text-[#5C6167]'
                        }`,
                        style: {
                          color:
                            isLinkActive(link) ||
                            link.subLinks?.some(subLink =>
                              isSubLinkExactlyActive(subLink)
                            )
                              ? '[#FE6434]'
                              : '#5C6167'
                        }
                      })}
                    </div>
                  )}
                  <span
                    className={`${
                      open
                        ? 'visible'
                        : 'hidden group-data-[collapsible=icon]:hidden'
                    } ${
                      isLinkActive(link)
                        ? 'text-[#5C6167]'
                        : 'font-medium text-[#5C6167] group-hover:text-[#5C6167]'
                    }`}
                  >
                    {link.title}
                    <UpgradeIconIfNeeded title={link.title} />
                  </span>
                </button>
              ) : (
                <Link
                  href={getFullPath(link)}
                  className='flex items-center gap-2'
                  onClick={e => handleProSidebarClick(e, link)}
                >
                  {link.icon && (
                    <div
                      className={`flex h-5 w-5 items-center justify-center rounded ${
                        isLinkActive(link) ||
                        link.subLinks?.some(subLink =>
                          isSubLinkExactlyActive(subLink)
                        )
                          ? 'text-[#FE6434]'
                          : ''
                      }`}
                    >
                      {React.createElement(link.icon, {
                        className: `h-5 w-5 ${
                          isLinkActive(link) ||
                          link.subLinks?.some(subLink =>
                            isSubLinkExactlyActive(subLink)
                          )
                            ? 'text-[#FE6434]'
                            : 'text-[#5C6167] group-hover:text-[#5C6167]'
                        }`,
                        style: {
                          color:
                            isLinkActive(link) ||
                            link.subLinks?.some(subLink =>
                              isSubLinkExactlyActive(subLink)
                            )
                              ? '[#FE6434]'
                              : '#5C6167'
                        }
                      })}
                    </div>
                  )}
                  <span
                    className={`${
                      open
                        ? 'visible'
                        : 'hidden group-data-[collapsible=icon]:hidden'
                    } ${
                      isLinkActive(link)
                        ? 'text-[#5C6167]'
                        : 'font-medium text-[#5C6167] group-hover:text-[#5C6167]'
                    }`}
                  >
                    {link.title}
                    <UpgradeIconIfNeeded title={link.title} />
                  </span>
                </Link>
              )}
            </SidebarMenuButton>

            {link.subLinks && link.subLinks.length > 0 && open && (
              <button
                onClick={e => {
                  e.stopPropagation()
                  setAccordionMenu(link.id)
                }}
                className='ml-2 rounded p-1 hover:bg-[#FFF0EB]'
              >
                <ChevronRight
                  className={`h-4 w-4 transition-transform ${
                    isOpen ? 'rotate-90' : ''
                  } ${isLinkActive(link) ? 'text-[#5C6167]' : 'text-[#5C6167]'}`}
                />
              </button>
            )}
          </div>

          {link.subLinks && link.subLinks.length > 0 && (
            <div
              style={{
                maxHeight: isOpen ? '500px' : '0px',
                opacity: isOpen ? 1 : 0,
                overflow: 'hidden',
                transition:
                  'max-height 0.35s cubic-bezier(0.4,0,0.2,1), opacity 0.25s',
                pointerEvents: isOpen ? 'auto' : 'none'
              }}
            >
              <SidebarMenuSub>
                {link.subLinks.map(subLink => (
                  <SidebarMenuSubItem key={subLink.id}>
                    {!isPro &&
                    (subLink.title === 'Journeys' ||
                      subLink.title === 'Custom Fields') ? (
                      <SidebarMenuSubButton
                        asChild
                        className={` ${
                          isSubLinkExactlyActive(subLink)
                            ? 'bg-[#FFF0EB] text-[#5C6167]'
                            : 'text-[#5C6167]'
                        } font-medium hover:bg-[#FFF0EB] hover:text-[#5C6167]`}
                      >
                        <button
                          type='button'
                          className='m-0 flex w-full items-center justify-between border-0 bg-transparent p-0 text-left'
                          onClick={e => handleProSubSidebarClick(e, subLink)}
                        >
                          <span>{subLink.title}</span>
                          <UpgradeIconIfNeeded title={subLink.title} />
                          <span />
                        </button>
                      </SidebarMenuSubButton>
                    ) : (
                      <Link href={getFullPath(subLink)} passHref>
                        <SidebarMenuSubButton
                          asChild
                          className={` ${
                            isSubLinkExactlyActive(subLink)
                              ? 'bg-[#FFF0EB] text-[#5C6167]'
                              : 'text-[#5C6167]'
                          } font-medium hover:bg-[#FFF0EB] hover:text-[#5C6167]`}
                        >
                          <span className='flex w-full items-center justify-between'>
                            <span>{subLink.title}</span>
                            <UpgradeIconIfNeeded title={subLink.title} />
                          </span>
                        </SidebarMenuSubButton>
                      </Link>
                    )}
                  </SidebarMenuSubItem>
                ))}
              </SidebarMenuSub>
            </div>
          )}
        </SidebarMenuItem>
      )
    })
  }

  return (
    <Sidebar
      collapsible='icon'
      variant='sidebar'
      side='left'
      className='h-[92vh] w-[240px] border-r bg-background py-6'
    >
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>{renderSidebarItems(sidebarLinks)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <div className='flex justify-start p-2'>
        <SidebarTrigger open={open} />
      </div>
      <ProModal
        open={proModalOpen}
        onOpenChange={setProModalOpen}
        redirectURL={proModalRedirect}
        title={proModalDetails.title}
        imageSrc={proModalDetails.imageSrc}
      />
    </Sidebar>
  )
}
