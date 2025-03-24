import React from 'react'
import type { Metadata } from 'next'
import { CRMProvider } from '@/context/crm-context/CRMContext'

export const metadata: Metadata = {
  title: 'CRM - Waltz AI',
  description: 'CRM/FORMS'
}

export default function CRMLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return <CRMProvider>{children}</CRMProvider>
}
