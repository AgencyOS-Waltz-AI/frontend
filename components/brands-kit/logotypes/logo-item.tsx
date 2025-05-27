'use client'

import { useState } from 'react'
import Image from 'next/image'
import { MoreVertical, Trash, Edit } from 'lucide-react'
import type { Logo } from './logotypes-section'
import { formatFileSize } from '@/lib/format-utils'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'

interface LogoItemProps {
  logo: Logo
  onDelete: (id: string) => void
  onRename: (logo: Logo) => void
}

export function LogoItem({ logo, onDelete, onRename }: LogoItemProps) {
  return (
    <div className='overflow-hidden rounded-lg'>
      <div className='group relative h-[170px] w-[170px]'>
        <div className='flex aspect-square w-full items-center justify-center overflow-hidden bg-none p-4'>
          <Image
            src={logo.url || '/placeholder.svg'}
            alt={logo.name}
            width={120}
            height={120}
            className='max-h-full max-w-full items-center justify-center object-contain'
          />
        </div>
        <div className='absolute right-2 top-2'>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className='rounded-full bg-transparent p-1 shadow-sm transition-colors hover:bg-[#F5F8FF]'>
                <MoreVertical className='h-4 w-4 text-slate-600' />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end' className='w-40'>
              <DropdownMenuItem onClick={() => onRename(logo)}>
                <Edit className='mr-2 h-4 w-4' />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onDelete(logo.id)}
                className='text-red-500 focus:text-red-500'
              >
                <Trash className='mr-2 h-4 w-4' />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <div className='p-3'>
        <p className='truncate text-sm font-medium' title={logo.name}>
          {logo.name}
        </p>
        <p className='mt-2 text-xs text-slate-500'>
          {formatFileSize(logo.size)}
        </p>
      </div>
    </div>
  )
}
