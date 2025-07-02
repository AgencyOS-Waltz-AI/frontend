'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { emailLoginForPreSignup } from '@/app/(main)/agency/(auth)/actions'
import { deleteItem, getOneItem } from '@/lib/dexie'
import { Suspense } from 'react'
import { createlandingPage, getLandingOfUser, createLanding, saveLandingPage } from '@/lib/landing-service'

function TempRedirectHandler() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function processRedirect() {
      
      try {
        const savedData = await getOneItem('auth_data')
        if (!savedData || !savedData.data) {
          setError('No login credentials found')
          setIsLoading(false)
          return
        }
        const email = savedData.data.email
        const password = savedData.data.password
        if (!email || !password) { 
          setError('Missing email or password in stored credentials')
          setIsLoading(false)
          return
        }
        const subAccount = await emailLoginForPreSignup(email, password)
        let landing = null
        if (subAccount && Array.isArray(subAccount) && subAccount[0]?.id) { 
          landing = await getLandingOfUser(subAccount[0].id)
          if (!landing) {
            landing = await createLanding(subAccount[0].id)
          }
          const createdLandingPage = await createlandingPage(
            `Landing Page ${new Date().toISOString()}`,
            landing.id,
          )
          const savedDate = await getOneItem('grapesEditor_content')
          // Check if Page array exists and has elements
          if (createdLandingPage && createdLandingPage.Page && createdLandingPage.Page.length > 0) {
            await saveLandingPage(
              createdLandingPage.landingPageId || '',
              createdLandingPage.Page[0].pageId || '',
              savedDate?.data
            )
          } else {
            console.error('Error: Missing Page data in createdLandingPage', createdLandingPage)
            setError('Failed to create landing page structure')
            setIsLoading(false)
            return
          }
          deleteItem('auth_data')
          deleteItem('grapesEditor_content')
          const url = `/subaccount/${subAccount[0].id}/landings/${createdLandingPage?.landingId}/builder/${createdLandingPage?.landingPageId}`
          setIsLoading(false)
          router.push(url)
        }
      } catch (err) {
        console.error('Error in redirect flow:', err)
        setError(
          err instanceof Error ? err.message : 'An unknown error occurred'
        )
        setIsLoading(false)
      }
    }
    processRedirect()
  }, [router, searchParams])

  if (isLoading) {
    return (
      <div
        className='relative flex min-h-screen w-full flex-col items-center justify-start text-white'
        style={{
          background: `
              linear-gradient(180deg, #040F24 0%, #071530 20%, #0A1B3C 40%, #0D2148 60%, #102754 80%, #132E60 100%),
              url('/images/grad1.svg') bottom left / 40% no-repeat,
              url('/images/grad2.svg') bottom right / 40% no-repeat`,
          backgroundBlendMode: 'normal, soft-light, soft-light',
          backgroundSize: '100% 100%, 40%, 40%',
          backgroundPosition: 'center, bottom left, bottom right',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className='flex flex-1 items-center justify-center'>
          <Image
            src='/images/loaderPrompt.png'
            width={400}  // Added width property
            height={300} // Added height property
            alt='Loading...'
            className='h-auto w-auto max-w-md animate-pulse'
          />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className='flex min-h-screen items-center justify-center'>
        <div className='text-center text-red-600'>
          <h2 className='mb-2 text-xl font-bold'>Authentication Error</h2>
          <p>{error}</p>
          <button
            className='mt-4 rounded bg-blue-600 px-4 py-2 text-white'
            onClick={() => router.push('/login')}
          >
            Go to Login
          </button>
        </div>
      </div>
    )
  }

  return null
}

export default function TempRedirect() {
  return (
    <Suspense
      fallback={
        <div
          className='relative flex min-h-screen w-full flex-col items-center justify-start text-white'
          style={{
            background: `
              linear-gradient(180deg, #040F24 0%, #071530 20%, #0A1B3C 40%, #0D2148 60%, #102754 80%, #132E60 100%),
              url('/images/grad1.svg') bottom left / 40% no-repeat,
              url('/images/grad2.svg') bottom right / 40% no-repeat`,
            backgroundBlendMode: 'normal, soft-light, soft-light',
            backgroundSize: '100% 100%, 40%, 40%',
            backgroundPosition: 'center, bottom left, bottom right',
            backgroundAttachment: 'fixed'
          }}
        >
          <div className='flex flex-1 items-center justify-center'>
            <Image
              src='/images/loaderPrompt.png'
              width={400}  // Added width property
              height={300} // Added height property
              alt='Loading...'
              className='h-auto w-auto max-w-md animate-pulse'
            />
          </div>
        </div>
      }
    >
      <TempRedirectHandler />
    </Suspense>
  )
}
