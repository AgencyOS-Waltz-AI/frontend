import React from 'react'
import type { Metadata } from 'next'
import Navbar from '../components/Navbar'
import { AppSidebar } from '@/components/ui/app-sidebar'
import { SidebarProvider } from '@/components/ui/sidebar'
import { SettingsProvider } from '@/context/settings-context/SettingsContext'

export const metadata: Metadata = {
  title: 'AI Design Center - Waltz AI',
  description: 'Create and manage AI-powered designs with Waltz AI'
}

export default function AIDesignCenterLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <div className='flex h-full flex-col'>
      <Navbar />
      <SidebarProvider>
        <AppSidebar />
        <SettingsProvider>
          <div className='h-[92vh] flex-1 overflow-auto'>{children}</div>
        </SettingsProvider>
      </SidebarProvider>
    </div>
  )
}
