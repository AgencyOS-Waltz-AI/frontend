import React from 'react'
import type { Metadata } from 'next'
import Header from '@/components/shared/Header/Header'
import { SidebarProvider } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/ui/app-sidebar'
import { CRMProvider } from '@/context/crm-context/CRMContext'
// import { FilterProvider } from '@/context/crm-context/UniFiedFilterContext'

export const metadata: Metadata = {
  title: 'Email Campaigns - Waltz AI',
  description: 'Email Campaigns'
}

export default function CRMLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className='flex h-full flex-col'>
      <div className='flex h-full flex-col'>
        <Header />
        <SidebarProvider>
          <AppSidebar />
          <CRMProvider>
            {/* <FilterProvider> */}
            <div className='h-[92vh] flex-1 overflow-auto'>{children}</div>
            {/* </FilterProvider> */}
          </CRMProvider>
        </SidebarProvider>
      </div>
    </div>
  )
}
