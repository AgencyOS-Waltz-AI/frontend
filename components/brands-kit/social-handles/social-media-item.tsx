'use client'

import Image from 'next/image'
import { MoreVertical, Trash, ExternalLink, Loader2 } from 'lucide-react'
import { useState } from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import type { SocialMedia } from './social-handles-section'

// Default social media icons
const socialIcons: Record<string, string> = {
  twitter: '/images/social-icons/twitter.png',
  facebook: '/images/social-icons/facebook.png',
  instagram: '/images/social-icons/instagram.png',
  linkedin: '/images/social-icons/linkedin.png',
  youtube: '/images/social-icons/youtube.png',
  tiktok: '/images/social-icons/tiktok.png',
  pinterest: '/images/social-icons/pinterest.png',
  others: '/images/social-icons/others.png'
}

interface SocialMediaItemProps {
  socialMedia: SocialMedia
  onDelete: (id: string) => void
  isLoading: boolean
  setLoadingItem: (id: string | null) => void
}

export function SocialMediaItem({
  socialMedia,
  onDelete,
  isLoading,
  setLoadingItem
}: SocialMediaItemProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const iconSrc = socialIcons[socialMedia?.platform?.toLowerCase()]

  const handleVisitLink = () => {
    window.open(socialMedia.accountUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className='h-[135px] w-[135px] overflow-hidden rounded-lg border bg-white'>
      <div className='relative flex h-full flex-col items-center justify-center p-2'>
        <div className='absolute right-1 top-1'>
          <DropdownMenu open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <DropdownMenuTrigger asChild>
              {isLoading ? (
                <Loader2 className='h-4 w-4 animate-spin' />
              ) : (
                <button className='rounded-md p-1 hover:bg-slate-100'>
                  <MoreVertical className='h-4 w-4 text-slate-600' />
                </button>
              )}
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end' className='w-40'>
              <DropdownMenuItem onClick={handleVisitLink}>
                <ExternalLink className='mr-2 h-4 w-4' />
                Visit
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  setLoadingItem(socialMedia.platform.toLowerCase() ?? null)
                  onDelete(socialMedia.platform.toLowerCase() ?? '')
                }}
                className='text-red-500 focus:text-red-500'
              >
                <Trash className='mr-2 h-4 w-4' />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className='mb-2 flex h-10 w-10 items-center justify-center'>
          <Image
            src={iconSrc}
            alt={socialMedia.platform}
            width={40}
            height={40}
            className='max-h-full max-w-full object-contain'
          />
        </div>

        <p className='text-center text-xs font-medium'>
          {socialMedia.platform}
        </p>
      </div>
    </div>
  )
}
