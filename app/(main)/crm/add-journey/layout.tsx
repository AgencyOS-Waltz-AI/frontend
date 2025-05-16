import React from 'react'
import type { Metadata } from 'next'
import { CRMProvider } from '@/context/crm-context/CRMContext'
import AddJourneyHeader from './_components/AddJourneyHeader'

export const metadata: Metadata = {
  title: 'Create Journey - Waltz AI',
  description: 'Create a new journey in CRM'
}

export default function AddJourneyLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className='flex h-full flex-col'>
      <AddJourneyHeader />
      <CRMProvider>
        <div className='flex-1 overflow-auto'>{children}</div>
      </CRMProvider>
    </div>
  )
}
