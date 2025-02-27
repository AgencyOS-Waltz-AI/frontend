import React from 'react'
import type { Metadata } from 'next'
import Header from '@/components/shared/Header/Header'
import { SidebarProvider } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/ui/app-sidebar'
import { SettingsProvider } from '@/context/settings-context/SettingsContext'

export const metadata: Metadata = {
  title: 'Settings - Waltz AI',
  description: 'Manage your settings'
}

export default function SettingsLayout({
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
          <SettingsProvider>
            <div className='h-[92vh] flex-1 overflow-auto'>{children}</div>
          </SettingsProvider>
        </SidebarProvider>
      </div>
    </div>
  )
}
