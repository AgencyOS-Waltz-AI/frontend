'use client'
import React, { useCallback, useState } from 'react'
import { ISidebarLink } from '@/types/projectTypes'
import { sidebarLinks } from '@/utils/constants'

import { ChevronDown, ChevronRight, PanelTop } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Sidebar() {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({})
  const [selectedLink, setSelectedLink] = useState<string | null>(null)
  const pathname = usePathname()

  const toggleMenu = useCallback((id: string) => {
    setOpenMenus(prev => ({ ...prev, [id]: !prev[id] }))
  }, [])

  // Track the selected link and update the selected state
  const handleSelect = useCallback((id: string) => {
    setSelectedLink(id)
  }, [])

  // Recursive function to render links with selected styles
  const renderLinks = (links: ISidebarLink[], level = 0) => {
    return links.map(link => {
      const isOpen = pathname.includes(link?.path || '')
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const isSelected = selectedLink === link?.id

      return (
        <div key={link?.id} className={`pl-[${level * 4}px] mt-2`}>
          <div
            className={`flex cursor-pointer items-center gap-4 px-3 py-2.5 ${pathname.includes(link?.path || '') ? 'bg-menubar-selected-menu-bg text-menubar-selected-menu rounded-md' : 'bg-white text-black'} `}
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
                    <PanelTop />
                    <span className='bg-menubar-selected-menu-bg text-menubar-selected-menu text-sm font-medium'>
                      {link.title}
                    </span>
                  </div>
                  {isOpen ? <ChevronDown /> : <ChevronRight />}
                </button>
              </Link>
            ) : (
              <Link href={`/${link.path}`} className='flex items-center gap-4'>
                <div
                  onClick={() => handleSelect(link?.id)}
                  className={`flex items-center gap-4 ${pathname.includes(link?.path || '') ? 'text-[#2E6CFF]' : 'bg-white text-black'} `}
                >
                  <PanelTop />
                  <span className='text-sm font-medium'>{link.title}</span>
                </div>
              </Link>
            )}
          </div>
          {isOpen && link.subLinks && (
            <div className='pl-4'>{renderLinks(link.subLinks, level + 1)}</div>
          )}
        </div>
      )
    })
  }

  return (
    <aside className='sm:w-[284px] flex h-full w-full max-w-xs flex-col gap-2 border-r border-gray-200 bg-white p-6'>
      {renderLinks(sidebarLinks)}
    </aside>
  )
}
