"use client"

import { usePathname } from 'next/navigation'
import { Toaster } from '@/components/ui/toaster'

export default function ConditionalToaster() {
  const pathname = usePathname()
  const isGrapesEditor = pathname.includes('/builder/')
  
  return <Toaster position={isGrapesEditor ? 'right' : 'right'} />
}