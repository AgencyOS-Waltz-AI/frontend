import { useState } from "react"
import { BrandKit, UseBrandKitsReturn } from "../types"
import { useCallback } from "react"

const useBrandKits = (): UseBrandKitsReturn => {
  const [brandKits, setBrandKits] = useState<BrandKit[]>([])

  const createBrandKit = useCallback((name: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const newBrandKit:any = {
      id: `brandkit_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name,
      colors: ['#AF2525', '#F8981A', '#261919']
    }

    setBrandKits(prev => [...prev, newBrandKit])
  }, [])

  return {
    brandKits,
    createBrandKit,
    isEmpty: brandKits.length === 0
  }
}

export default useBrandKits
