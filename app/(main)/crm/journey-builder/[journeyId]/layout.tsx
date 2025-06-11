import React from 'react'
import type { Metadata } from 'next'
import { CRMProvider } from '@/context/crm-context/CRMContext'
import { JourneyBuilderHeader } from '@/app/(main)/crm/journey-builder/_components/journey-builder-header/JourneyBuilderHeader'
import { JourneyProvider } from '@/context/journey-builder/JourneyBuilder'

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
    <JourneyProvider>
      <div className='flex h-full flex-col'>
        <JourneyBuilderHeader />
        <CRMProvider>
          <div className='flex-1 overflow-auto'>{children}</div>
        </CRMProvider>
      </div>
    </JourneyProvider>
  )
}
