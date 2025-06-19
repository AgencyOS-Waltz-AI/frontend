import React from 'react'
import type { Metadata } from 'next'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'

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
    <div className='flex flex-col h-screen'>
      <Navbar /> 
      <div className='flex flex-1'>
        <div className='hidden md:block'>
          <Sidebar />
        </div>
        <main className='flex-1 overflow-auto bg-white'>
          {children}
        </main>
      </div>
    </div>
  )
}