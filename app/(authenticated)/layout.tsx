import React from 'react'
import { WebSocketProvider } from '@/context/websocket-context/WebSocketContext'
import { createClient } from '@/utils/supabase/client'
import { redirect } from 'next/navigation'

export default async function AuthenticatedLayout({
  children
}: {
  children: React.ReactNode
}) {
  const supabase = createClient()
  const { data: { session } } = await supabase.auth.getSession()

  if (!session) {
    redirect('/login')
  }

  return (
    <WebSocketProvider>
      {children}
    </WebSocketProvider>
  )
} 