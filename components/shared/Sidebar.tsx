'use client'
import React, { useCallback, useState } from 'react'
import { ISidebarLink } from '@/types/projectTypes'
import { sidebarLinks } from '@/utils/constants'

import { ChevronDown, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useIsMobile } from '@/hooks/use-mobile'

export default function Sidebar() {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({})
  const [selectedLink, setSelectedLink] = useState<string | null>(null)
  const pathname = usePathname()
  const isMobile = useIsMobile()

  const toggleMenu = useCallback((id: string) => {
    setOpenMenus(prev => ({ ...prev, [id]: !prev[id] }))
  }, [])

  // Track the selected link and update the selected state
  const handleSelect = useCallback((id: string) => {
    setSelectedLink(id)
  }, [])

  const isLinkActive = useCallback(
    (linkPath: string | undefined) => {
      if (!linkPath) return false

      // Special handling for specific sections
      if (linkPath === 'landings') {
        return pathname.includes(linkPath) && !pathname.includes('image-assets')
      }

      // For image-assets
      if (linkPath === 'image-assets') {
        return pathname.includes('image-assets')
      }

      // For other cases, check direct match
      return pathname.includes(linkPath)
    },
    [pathname]
  )

  // Check if a sublink is exactly active
  const isExactPathActive = useCallback(
    (path: string | undefined) => {
      if (!path) return false
      return pathname === `/${path}`
    },
    [pathname]
  )

  // Recursive function to render links with selected styles
  const renderLinks = (links: ISidebarLink[], level = 0) => {
    return links.map(link => {
      const isOpen = pathname.includes(link?.path || '')
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const isSelected = selectedLink === link?.id
      const isActive = isLinkActive(link.path)
      const textColorClass = isActive ? 'text-[#2E6CFF]' : 'text-black'

      return (
        <div key={link?.id} className={`pl-[${level * 4}px] mt-2`}>
          <div
            className={`flex cursor-pointer items-center gap-4 px-3 py-2.5 ${pathname.includes(link?.path || '') ? 'rounded-md bg-menubar-selected-menu-bg text-menubar-selected-menu' : 'bg-white'} `}
          >
            {link.subLinks ? (
              <Link
                href={`/${link.path}`}
                className='flex w-full items-center gap-4'
              >
                <button
                  onClick={() => {
                    toggleMenu(link?.id)
                    handleSelect(link?.id)
                  }}
                  className='flex w-full items-center justify-between gap-4 text-left'
                >
                  <div className='flex items-center gap-4'>
                    {link.icon
                      ? React.createElement(link.icon, {
                          className: `h-5 w-5 ${textColorClass}`
                        })
                      : null}
                    <span
                      className={`bg-menubar-selected-menu-bg ${textColorClass} text-sm font-medium`}
                    >
                      {link.title}
                    </span>
                  </div>
                  {isOpen ? (
                    <ChevronDown className={textColorClass} />
                  ) : (
                    <ChevronRight className={textColorClass} />
                  )}
                </button>
              </Link>
            ) : (
              <Link href={`/${link.path}`} className='flex items-center gap-4'>
                <div
                  onClick={() => handleSelect(link?.id)}
                  className={`flex items-center gap-4`}
                >
                  {link.icon
                    ? React.createElement(link.icon, {
                        className: `h-5 w-5 ${textColorClass}`
                      })
                    : null}
                  <span className={`text-sm font-medium ${textColorClass}`}>
                    {link.title}
                  </span>
                </div>
              </Link>
            )}
          </div>
          {isOpen && link.subLinks && (
            <div className='pl-4'>
              {link.subLinks.map(subLink => {
                const isSubLinkActive = isExactPathActive(subLink.path)
                const subLinkTextColor = isSubLinkActive
                  ? 'text-[#2E6CFF]'
                  : 'text-black'

                return (
                  <div key={subLink.id} className='mt-2'>
                    <div
                      className={`flex cursor-pointer items-center gap-4 px-3 py-2.5`}
                    >
                      <Link
                        href={`/${subLink.path}`}
                        className='flex items-center gap-4'
                      >
                        <div className='flex items-center gap-4'>
                          {subLink.icon
                            ? React.createElement(subLink.icon, {
                                className: `h-5 w-5 ${subLinkTextColor}`
                              })
                            : null}
                          <span
                            className={`text-sm font-medium ${subLinkTextColor}`}
                          >
                            {subLink.title}
                          </span>
                        </div>
                      </Link>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )
    })
  }

  if (isMobile) {
    return null
  }

  return (
    <aside className='flex h-full w-full max-w-xs flex-col gap-2 border-r border-gray-200 bg-white p-6 sm:w-[284px]'>
      {renderLinks(sidebarLinks)}
    </aside>
  )
}
