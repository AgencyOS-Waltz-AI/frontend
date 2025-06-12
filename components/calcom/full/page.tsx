'use client'

import { useEffect, useState } from 'react'

export default function CalFullPage() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Add a small delay to ensure Cal.com is fully loaded
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className='w-full'>
      {isLoading ? (
        <div className='flex min-h-screen items-center justify-center'>
          <div className='text-center'>
            <h1 className='mb-4 text-2xl font-semibold'>Loading Cal.com...</h1>
            <p className='text-gray-600'>
              Please wait while we load the full Cal.com interface.
            </p>
          </div>
        </div>
      ) : (
        <iframe
          src='http://localhost:3001/settings/profile'
          style={{ width: '100%', height: '100%', border: 'none' }}
          title='Cal.com Full Interface'
          sandbox='allow-same-origin allow-scripts allow-popups allow-forms'
          referrerPolicy='no-referrer'
        />
      )}
    </div>
  )
}
