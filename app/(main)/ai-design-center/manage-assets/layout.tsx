import React from 'react'
import type { Metadata } from 'next'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'

export const metadata: Metadata = {
  title: 'Manage Assets - Waltz AI',
  description: 'Manage AI-powered assets with Waltz AI'
}

export default function AIDesignCenterLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <div className='flex h-screen flex-col'>
      <Navbar />
      <div className='flex flex-1'>
        <div className='hidden md:block'>
          <Sidebar />
        </div>
        <main className='flex-1 overflow-auto bg-white'>{children}</main>
      </div>
    </div>
  )
}
