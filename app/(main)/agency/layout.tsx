import React from 'react'
import type { Metadata } from 'next'
import Header from '@/components/shared/Header/Header'
// import { SidebarProvider } from '@/components/ui/sidebar'
// import { AppSidebar } from '@/components/ui/app-sidebar'

export const metadata: Metadata = {
  title: 'Agency Dashboard - Waltz AI',
  description: 'Manage your agency dashboard with Waltz AI'
}

export default function AgencyLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className='flex h-full flex-col'>
      {/* @ts-expect-error Server Component */}
      <Header />
      {/* <SidebarProvider>
        <AppSidebar /> */}
      {children}
      {/* </SidebarProvider> */}
    </div>
  )
}
