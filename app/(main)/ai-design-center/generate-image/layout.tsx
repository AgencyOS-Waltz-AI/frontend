import React from 'react'
import type { Metadata } from 'next'
import Navbar from '../components/Navbar'

export const metadata: Metadata = {
  title: 'Generate and Edit Image - Waltz AI',
  description: 'Create and manage AI-powered designs with Waltz AI'
}

export default function AIDesignCenterLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <div className='flex h-screen flex-col bg-heading-black'>
      <Navbar />
      <div className='flex flex-1'>
        <main className='flex-1 overflow-auto bg-heading-black'>
          {children}
        </main>
      </div>
    </div>
  )
}
