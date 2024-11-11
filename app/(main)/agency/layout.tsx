import React from 'react'
import type { Metadata } from 'next'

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
    <div className='h-full'>
      {/* <div className='flex h-full'>  */}
      {children}
    </div>
  )
}
