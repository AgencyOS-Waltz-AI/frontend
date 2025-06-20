import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useToast } from '@/hooks/use-toast'

export function useUpdateEmailSuccessToast() {
  const router = useRouter()
  const pathname = usePathname()
  const { toast } = useToast()

  useEffect(() => {
    if (typeof window === 'undefined') return

    const searchParams = new URLSearchParams(window.location.search)
    if (searchParams.get('update-email') === 'success') {
      toast({
        variant: 'success',
        title: 'Your email has been updated successfully!',
        duration: 5000
      })

      const newUrl = window.location.pathname
      router.replace(newUrl)
    }
  }, [pathname, router, toast])
}
