import React from 'react'
import type { Metadata } from 'next'
import Header from '@/components/shared/Header/Header'
import { SidebarProvider } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/ui/app-sidebar'
import { AnalyticsProvider } from '@/context/analytics-context/AnalyticsContext'

export const metadata: Metadata = {
  title: 'Agency Dashboard - Waltz AI',
  description: 'Manage your agency dashboard with Waltz AI'
}
export default function AgencyLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  // console.log('analytics layout')
  return (
    <div className='flex h-full flex-col'>
      <Header />
      <SidebarProvider>
        <AppSidebar />
        <AnalyticsProvider>
          <div className='h-[92vh] flex-1 overflow-auto p-8'>{children}</div>
        </AnalyticsProvider>
      </SidebarProvider>
    </div>
  )
}
