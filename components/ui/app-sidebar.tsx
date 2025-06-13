'use client'
import React, { useState, useCallback } from 'react'
import { ISidebarLink } from '@/types/projectTypes'
import { sidebarLinks } from '@/utils/constants'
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

export function AppSidebar() {
  const { open } = useSidebar()
  const [openMenus, setOpenMenus] = useState<{ [key: string]: boolean }>({})
  const params = useParams()
  const pathname = usePathname()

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

  const renderSidebarItems = (links: ISidebarLink[]) => {
    return links.map(link => (
      <SidebarMenuItem key={link.id}>
        <div className='flex items-center'>
          <SidebarMenuButton
            asChild
            className={`py-[24px] ${
              isLinkActive(link) 
                ? link.path === 'crm/main' 
                  ? 'text-[#FE6434] bg-[#FFF0EB]' 
                  : 'text-[#2E6CFF]' 
                : ''
            } ${
              link.path === 'crm/main' 
                ? 'hover:bg-[#FFF0EB] hover:text-[#FE6434]' 
                : ''
            }`}
          >
            <Link href={getFullPath(link)} className='flex items-center gap-2'>
              {link.icon &&
                React.createElement(link.icon, {
                  className: `h-4 w-4 ${
                    isLinkActive(link) 
                      ? link.path === 'crm/main' 
                        ? 'text-[#FE6434]' 
                        : 'text-[#FE6434]' 
                      : link.path === 'crm/main' 
                        ? 'text-[#FE6434] group-hover:text-[#FE6434]' 
                        : 'text-foreground'
                  }`
                })}
              <span
                className={`${
                  open
                    ? 'visible'
                    : 'hidden group-data-[collapsible=icon]:hidden'
                } ${
                  isLinkActive(link) 
                    ? link.path === 'crm/main' 
                      ? 'text-[#FE6434]' 
                      : 'text-[#2E6CFF]' 
                    : link.path === 'crm/main'
                      ? 'group-hover:text-[#FE6434]'
                      : ''
                }`}
              >
                {link.title}
              </span>
            </Link>
          </SidebarMenuButton>

          {link.subLinks && link.subLinks.length > 0 && open && (
            <button
              onClick={() => toggleSubmenu(link.id)}
              className='ml-2 rounded p-1 hover:bg-[EAF0FF]'
            >
              <ChevronRight
                className={`h-4 w-4 transition-transform ${
                  openMenus[link.id] ? 'rotate-90' : ''
                } ${isLinkActive(link) ? 'text-[#2E6CFF]' : ''}`}
              />
            </button>
          )}
        </div>

        {link.subLinks && link.subLinks.length > 0 && openMenus[link.id] && (
          <SidebarMenuSub>
            {link.subLinks.map(subLink => (
              <SidebarMenuSubItem key={subLink.id}>
                <Link href={getFullPath(subLink)} passHref>
                  <SidebarMenuSubButton
                    asChild
                    className={`
                      ${isSubLinkExactlyActive(subLink) 
                        ? link.path === 'crm/main' 
                          ? 'text-[#FE6434] bg-[#FFF0EB]' 
                          : 'text-[#2E6CFF]' 
                        : ''}
                      hover:bg-[${link.path === 'crm/main' ? '#FFF0EB' : ''}]
                      hover:text-[${link.path === 'crm/main' ? '#FE6434' : ''}]
                    `}
                  >
                    <span className='flex items-center'>
                      {subLink.icon &&
                        React.createElement(subLink.icon, {
                          className: `mr-2 h-4 w-4 ${
                            isSubLinkExactlyActive(subLink) 
                              ? link.path === 'crm/main' 
                                ? 'text-[#FE6434]' 
                                : 'text-[#2E6CFF]' 
                              : link.path === 'crm/main' 
                                ? 'text-[#FE6434]' 
                                : 'text-foreground'
                          }`
                        })}
                      <span>{subLink.title}</span>
                    </span>
                  </SidebarMenuSubButton>
                </Link>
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
    </Sidebar>
  )
}
