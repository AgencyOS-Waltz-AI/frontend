import { useState, useEffect } from 'react'

export function useDynamicIsMobile(isPro: boolean) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      const breakpoint = isPro ? 768 : 850
      setIsMobile(window.innerWidth < breakpoint)
    }

    handleResize()

    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [isPro])

  return isMobile
}
