'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react'
import { BrandRepositoryResponse } from '@/lib/brand-repo-services'

interface BrandKitContextType {
  brandKitId: string | null
  repository: BrandRepositoryResponse | null
  loading: boolean
  error: string | null
  setBrandKitId: (id: string | null) => void
  setRepository: (repo: BrandRepositoryResponse | null) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
}

const BrandKitContext = createContext<BrandKitContextType | undefined>(undefined)

export function BrandKitProvider({ children }: { children: ReactNode }) {
  const [brandKitId, setBrandKitId] = useState<string | null>(null)
  const [repository, setRepository] = useState<BrandRepositoryResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const value = {
    brandKitId,
    repository,
    loading,
    error,
    setBrandKitId,
    setRepository,
    setLoading,
    setError
  }

  return (
    <BrandKitContext.Provider value={value}>
      {children}
    </BrandKitContext.Provider>
  )
}

export function useBrandKit() {
  const context = useContext(BrandKitContext)
  if (context === undefined) {
    throw new Error('useBrandKit must be used within a BrandKitProvider')
  }
  return context
}