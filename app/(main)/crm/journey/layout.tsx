import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/shared/Header/Header';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/ui/app-sidebar';
import { CRMProvider } from '@/context/crm-context/CRMContext';
import { JourneyProvider } from '@/context/journey-builder/JourneyBuilder';

export const metadata: Metadata = {
  title: 'Journey - Waltz AI',
  description: 'Manage customer journeys in CRM'
};

export default function JourneyLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className='flex h-full flex-col'>
      <div className='flex h-full flex-col'>
        <Header />
        <SidebarProvider>
          <AppSidebar />
          <CRMProvider>
            <JourneyProvider>
              <div className='h-[92vh] flex-1 overflow-auto'>{children}</div>
            </JourneyProvider>
          </CRMProvider>
        </SidebarProvider>
      </div>
    </div>
  )
}