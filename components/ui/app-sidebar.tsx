'use client'
import React, { useState, useCallback } from 'react'
import { ISidebarLink } from '@/types/projectTypes'
import { sidebarLinks, proModalConfig } from '@/utils/constants'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { useParams, usePathname } from 'next/navigation'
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
  const [openMenus, setOpenMenus] = useState<{ [key: string]: boolean }>({})
  const params = useParams()
  const pathname = usePathname()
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

  const toggleSubmenu = (linkId: string) => {
    setOpenMenus(prev => ({
      ...prev,
      [linkId]: !prev[linkId]
    }))
  }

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

  const renderSidebarItems = (links: ISidebarLink[]) => {
    return links.map(link => (
      <SidebarMenuItem key={link.id}>
        <div
          className={`flex items-center ${
            isLinkActive(link) ? 'bg-[#FFF0EB] text-[#5C6167]' : ''
          } ${
            link.id === 'crm-link' ? 'cursor-pointer' : ''
          } rounded-lg hover:bg-[#FFF0EB] hover:text-[#5C6167] focus:outline-none focus-visible:outline-none`}
          onClick={() => {
            if (
              link.id === 'crm-link' &&
              link.subLinks &&
              link.subLinks.length > 0
            ) {
              toggleSubmenu(link.id)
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
              // For other menu items, use Link as before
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
                toggleSubmenu(link.id)
              }}
              className='ml-2 rounded p-1 hover:bg-[#FFF0EB]'
            >
              <ChevronRight
                className={`h-4 w-4 transition-transform ${
                  openMenus[link.id] ? 'rotate-90' : ''
                } ${isLinkActive(link) ? 'text-[#5C6167]' : 'text-[#5C6167]'}`}
              />
            </button>
          )}
        </div>

        {link.subLinks && link.subLinks.length > 0 && openMenus[link.id] && (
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
        )}
      </SidebarMenuItem>
    ))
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
