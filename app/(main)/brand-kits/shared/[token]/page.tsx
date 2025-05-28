'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Loader } from 'lucide-react'
import Button from '@/components/ui/Button'
import Title from '@/components/ui/Title'
import { accessSharedBrandRepository, BrandRepositoryResponse } from '@/lib/brand-repo-services'

export default function SharedBrandKitPage({ params }: { params: { token: string } }) {
  const { token } = params
  const router = useRouter()
  
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [repository, setRepository] = useState<BrandRepositoryResponse | null>(null)
  
  useEffect(() => {
    const fetchSharedRepository = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const data = await accessSharedBrandRepository(token)
        
        if (data) {
          setRepository(data)
          router.push(`/brand-kits/${data.id}`)
        } else {
          setError('Could not access the shared brand kit')
        }
      } catch (err) {
        console.error('Error accessing shared repository:', err)
        setError('Error accessing the shared brand kit')
      } finally {
        setLoading(false)
      }
    }
    
    fetchSharedRepository()
  }, [token, router])
  
  if (loading) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center">
        <Loader className="h-8 w-8 animate-spin text-blue-500" />
        <p className="mt-4 text-lg text-gray-600">Accessing shared brand kit...</p>
      </div>
    )
  }
  
  if (error) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center p-4">
        <div className="max-w-md text-center">
        <Title 
            tag="h1" 
            text="Access Error" 
            className="text-2xl font-bold text-gray-800" 
            /> 
          <p className="mt-2 text-gray-600">{error}</p>
          <p className="mt-4 text-gray-600">The link may be invalid or you may not have permission to access this brand kit.</p>
          <Button
            onClick={() => router.push('/brand-kits')}
            className="mt-6 rounded-full bg-blue-600 px-6 py-2 text-white hover:bg-blue-700"
          >
            Go to Brand Kits
          </Button>
        </div>
      </div>
    )
  }
  
  return (
    <div className="flex h-screen w-full items-center justify-center">
      <Loader className="h-8 w-8 animate-spin text-blue-500" />
    </div>
  )
}