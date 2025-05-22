'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { emailLoginTemp } from '@/app/(main)/agency/(auth)/actions'
import { deleteItem, getOneItem } from '@/lib/dexie'
import {
  createLanding,
  createlandingPage,
  getLandingOfUser
} from '@/lib/queries'
import { Suspense } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { saveLandingPage } from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_actions/actions'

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

        const subAccount = await emailLoginTemp(email, password)
        let landing = null

        if (subAccount && Array.isArray(subAccount) && subAccount[0]?.id) {
          landing = await getLandingOfUser(subAccount[0].id)
          if (!landing) {
            landing = await createLanding(
              {
                id: uuidv4(),
                name: `Landing ${new Date().toISOString()}`,
                SubAccount: {
                  connect: {
                    id: subAccount[0].id
                  }
                }
              },
              email
            )
          }

          const createdLandingPage = await createlandingPage(
            `Landing Page ${new Date().toISOString()}`,
            landing.id,
            subAccount[0].id,
            email
          )

          const savedDate = await getOneItem('grapesEditor_content')

          await saveLandingPage(
            createdLandingPage?.landingPageId || '',
            createdLandingPage?.Page[0].pageId || '',
            savedDate?.data
          )
          deleteItem('auth_data')
          deleteItem('grapesEditor_content')

          const url = `/subaccount/${subAccount[0].id}/landings/${landing.id}/builder/${createdLandingPage?.landingPageId}`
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
          <img
            src='/images/loaderPrompt.png'
            alt='Loading...'
            className='h-auto w-auto max-w-md animate-pulse'
          />
        </div>
      </div>
    )
  }

  if (error) {
    console.log(error)
    deleteItem('auth_data')
    deleteItem('grapesEditor_content')
    router.push('/agency/signin')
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
            <img
              src='/images/loaderPrompt.png'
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
