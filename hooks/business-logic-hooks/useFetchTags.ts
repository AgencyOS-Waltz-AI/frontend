import { useState, useEffect } from 'react'
import { getAgencyUserForm } from '@/lib/queries'

export default function useFetchTags() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [tags, setTags] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const fetchTags = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const agencyUser = await getAgencyUserForm()
      if (agencyUser !== null && agencyUser.agencyUser) {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_MATOMO_API_URL}/email-campaign-tags/agency-user/${agencyUser.agencyUser.id}`
        )
        if (!response.ok) {
          throw new Error('Failed to fetch tags')
        }
        const data = await response.json()
        setTags(data)
      }
    } catch (error) {
      console.error('Error fetching tags:', error)
      setError('Failed to fetch tags')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchTags()
  }, [])

  return { tags, isLoading, error, refetchTags: fetchTags }
}
