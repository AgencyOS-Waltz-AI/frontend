'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense } from 'react'

function PaymentSuccessAnimation() {
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative h-32 w-32 flex items-center justify-center">
        {/* Animated circle */}
        <svg className="absolute h-full w-full" viewBox="0 0 100 100">
          <circle
            className="stroke-gray-300"
            cx="50"
            cy="50"
            r="40"
            fill="none"
            strokeWidth="8"
          />
          <circle
            className="stroke-green-500 animate-[circle-completion_1s_ease-in-out_forwards]"
            cx="50"
            cy="50"
            r="40"
            fill="none"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="251.2"
            strokeDashoffset="251.2"
          />
        </svg>
        {/* Animated checkmark */}
        <svg 
          className="absolute h-1/2 w-1/2 animate-[checkmark_0.5s_ease-in-out_0.7s_forwards]" 
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0"
        >
          <path d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h2 className="mt-4 text-xl font-semibold text-green-600">Payment Successful!</h2>
      <p className="mt-2 text-gray-600">Your account is being set up...</p>
    </div>
  )
}

function PaymentConfirmHandler() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const agencyId = searchParams.get('agency')
  
  useEffect(() => {
    // Show payment success animation for 3 seconds then redirect
    const timer = setTimeout(() => {
      if (agencyId) {
        // If we have an agency ID, redirect to invite members page
        router.push(`/agency/${agencyId}/invite-members`)
      } else {
        // Default redirect without agency ID
        router.push('/auth/redirecting-to-editor')
      }
    }, 3000)

    return () => clearTimeout(timer)
  }, [router, agencyId])

  return (
    <div
      className='relative flex min-h-screen w-full flex-col items-center justify-center text-white'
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
      <PaymentSuccessAnimation />
    </div>
  )
}

export default function PaymentConfirm() {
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
              alt='Loading...'
              className='h-auto w-auto max-w-md animate-pulse'
            />
          </div>
        </div>
      }
    >
      <PaymentConfirmHandler />
    </Suspense>
  )
}