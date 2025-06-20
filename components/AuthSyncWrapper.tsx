'use client'

import { useAuthSync } from '@/lib/use-auth-async'

export default function AuthSyncWrapper({
  children
}: {
  children: React.ReactNode
}) {
  useAuthSync()
  return <>{children}</>
}
