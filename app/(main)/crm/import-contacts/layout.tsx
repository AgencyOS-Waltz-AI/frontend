import React from 'react'
import type { Metadata } from 'next'
import Header from '@/components/shared/Header/Header'
import { SidebarProvider } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/ui/app-sidebar'
import { CRMProvider } from '@/context/crm-context/CRMContext'
import { Toaster } from "@/components/ui/toaster"
import { ToastProvider } from "@/components/ui/toast"

export const metadata: Metadata = {
  title: 'CRM - Waltz AI',
  description: 'CRM/FORMS'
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
          <ToastProvider>
            <CRMProvider>
              <div className='h-[92vh] flex-1 overflow-auto'>{children}</div>
            </CRMProvider>
          </ToastProvider>
          <Toaster position='right' />
        </SidebarProvider>
      </div>
    </div>
  )
}