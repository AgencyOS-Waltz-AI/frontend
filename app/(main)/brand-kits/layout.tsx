import React from 'react'
import type { Metadata } from 'next'
import Header from '@/components/shared/Header/Header'
import { SidebarProvider } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/ui/app-sidebar'
import { BrandKitProvider } from '@/context/brands-kit/brandskit-context'

export const metadata: Metadata = {
  title: 'Brand Kits - Waltz AI',
  description: 'Manage your Brand Kits'
}

export default function BrandKitsLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className='flex h-full flex-col'>
      <div className='flex h-full flex-col'>
        <BrandKitProvider>
          <Header />
          <SidebarProvider>
            <AppSidebar />
            <div className='h-[92vh] flex-1 overflow-auto'>{children}</div>
          </SidebarProvider>
        </BrandKitProvider>
      </div>
    </div>
  )
}
