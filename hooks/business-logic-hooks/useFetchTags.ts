import { useState, useEffect } from 'react'
// import { getAgencyUserForm } from '@/lib/queries'
import { getAgencyUserTags } from '@/lib/services'
import { getAgencyUserData } from '@/app/(main)/agency/(auth)/helper'

interface Tag {
  id: string
  name: string
  leadsCount: number
  createdAt: string
}

export default function useFetchTags() {
  const [tags, setTags] = useState<Tag[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [metadata, setMetadata] = useState({
    total: 0,
    page: 0,
    total_pages: 0
  })

  const fetchTags = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const agencyUser = getAgencyUserData()
      if (agencyUser) {
        const response = await getAgencyUserTags(agencyUser?.id)
        if (response) {
          setTags(response.tags)
          setMetadata({
            total: response.total,
            page: response.page,
            total_pages: response.total_pages
          })
        }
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

  return {
    tags,
    isLoading,
    error,
    refetchTags: fetchTags,
    metadata
  }
}
