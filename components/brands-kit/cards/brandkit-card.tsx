'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Edit, ExternalLink, MoreVertical, Trash } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import Link from 'next/link'

interface BrandKitCardProps {
  name: string
  colors: string[]
  onEdit?: () => void
  onDelete?: () => void
}

export default function BrandKitCard({
  name,
  colors,
  onEdit,
  onDelete
}: BrandKitCardProps) {
  return (
    <div>
      <Card className='w-full max-w-[320px] mx-auto overflow-hidden rounded-sm border-2 border-[#EFF2F9]'>
        <CardContent className='relative p-6'>
          <div className='absolute right-2 top-2'>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className='flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F4F5] p-1 shadow-sm hover:bg-[#E4E4E7]'>
                  <MoreVertical className='h-4 w-4 text-gray-600' />
                </button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align='end' className='w-40'>
                <Link href={`/brand-kits/${name}`}>
                  <DropdownMenuItem>
                    <ExternalLink className='mr-2 h-4 w-4' />
                    View
                  </DropdownMenuItem>
                </Link>

                <DropdownMenuItem>
                  <Edit className='mr-2 h-4 w-4' />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem className='text-red-500 focus:text-red-500'>
                  <Trash className='mr-2 h-4 w-4' />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className='flex items-center justify-center gap-4 py-10'>
            {colors.map((color, index) => (
              <div
                key={index}
                className='h-12 w-12 rounded-full'
                style={{ backgroundColor: color }}
                aria-label={`Brand color ${index + 1}`}
              />
            ))}
          </div>
        </CardContent>
      </Card>
      <h3 className='mt-2 text-base font-semibold text-left'>{name}</h3>
    </div>
  )
}