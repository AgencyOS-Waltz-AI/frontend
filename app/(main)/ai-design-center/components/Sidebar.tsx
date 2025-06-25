'use client'
import { usePathname, useRouter } from 'next/navigation'
import { aiDesignCenterLinks } from '../lib/constants'
import { ArrowLeft, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import Image from 'next/image'
import { DEFAULT_SUBACCOUNT_ID, DEFAULT_LANDING_ID } from '@/utils/constants'



export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(true)
 

  const handleBackClick = (): void => {
    router.push(`/subaccount/${DEFAULT_SUBACCOUNT_ID}/landings/${DEFAULT_LANDING_ID}/landings`)
  }

  return (
    <div
      className={`${isOpen ? 'w-64' : 'w-20'} border-r border-gray-200 bg-white pt-4 transition-all duration-300 h-full`}
    >
      <nav className='flex h-screen flex-col px-5'>
        {/* Back to Waltz button */}
        <button
          onClick={handleBackClick}
          className={`font-inter flex items-center gap-3 rounded-[8px] py-3 text-[13px] font-semibold text-gray-700 hover:bg-gray-50 ${!isOpen && 'justify-center'}`}
        >
          <ArrowLeft className='h-4 w-4' />
          {isOpen && <span className='capitalize'>Back to Waltz</span>}
        </button>

        {/* Divider line with left and right spacing */}
        <div className='my-4'>
          <div className='h-[1px] bg-gray-200' />
        </div>

        {/* Navigation Links */}
        <div className='flex flex-col gap-4 mt-1'>
          {aiDesignCenterLinks.map(link => {
            if (link.isHeader) return null

            const isActive = pathname === link.path

            return (
              <Link
                key={link.id}
                href={link.path}
                className={`font-inter flex items-center gap-3 rounded-[8px] px-2 py-1 text-[13px] font-semibold ${isActive ? 'bg-[#FFF5F2] text-[#FE6434]' : 'text-gray-700 hover:bg-gray-50'} ${!isOpen && 'justify-center px-2'} ${link.className || ''} `}
              >
                {link.icon && typeof link.icon === 'string' && (
                  <Image
                    src={link.icon}
                    alt='AI Design Center Logo'
                    width={24}
                    height={24}
                  />
                )}
                {isOpen && (
                  <span className='flex-1 capitalize'>{link.title}</span>
                )}
                {isOpen && isActive && (
                  <ChevronRight className='h-4 w-4 text-[#FE6434]' />
                )}
              </Link>
            )
          })}
        </div>

        {/* Collapse Button - At the bottom */}
        <div
          className={`mt-auto ${isOpen ? 'px-6' : 'px-2'} my-4 mt-[calc(100vh-500px)]`}
        ></div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`font-inter flex items-center gap-3 rounded-[8px] py-1 px-2 text-[13px] font-semibold text-gray-700 hover:bg-gray-50 ${!isOpen && 'justify-center px-2'} `}
        >
          <Image
            src='/images/collapse-icon.svg'
            alt='AI Design Center Logo'
            width={24}
            height={24}
          />
          {isOpen && <span className='text-sm'>Collapse</span>}
        </button>
      </nav>
    </div>
  )
}
