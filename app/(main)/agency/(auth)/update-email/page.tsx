'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { updateEmailByAccessToken } from '@/lib/auth-service'
import Loader from '@/components/shared/Loader/Loader'

const EmailChangeConfirmation = () => {
  const [message, setMessage] = useState<string | null>(null)
  const [isVerified, setIsVerified] = useState(false)
  const [isUpdatingUser, setIsUpdatingUser] = useState(false)

  useEffect(() => {
    const hash = window.location.hash // e.g. #message=...
    if (hash.startsWith('#message=')) {
      
      const rawMessage = hash.replace('#message=', '')

      const plusReplaced = rawMessage.replace(/\+/g, ' ')

      const finalMessage = decodeURIComponent(plusReplaced)

      setMessage(finalMessage)
    }

    const { accessToken, refreshToken } = extractTokensFromHash()
    if (accessToken && refreshToken) {
      updateUserEmail(accessToken, refreshToken)
    }
  }, [])

  async function updateUserEmail(accessToken: string, refreshToken: string) {
    setIsUpdatingUser(true)
    const response = await updateEmailByAccessToken(accessToken, refreshToken)
    if (response.success) {
      setIsVerified(true)
    } else {
      setIsVerified(false)
    }

    setIsUpdatingUser(false)
  }

  function extractTokensFromHash() {
    const hash = window.location.hash.substring(1) // Remove the `#`
    const params = new URLSearchParams(hash)

    const accessToken = params.get('access_token')
    const refreshToken = params.get('refresh_token')

    return { accessToken, refreshToken }
  }

  return (
    <div className='flex h-[100%] items-center justify-center px-4'>
      {isUpdatingUser || typeof window === 'undefined' ? (
        <Loader />
      ) : !message && !isUpdatingUser && !isVerified ? (
        <div className='w-full max-w-md rounded-lg bg-white p-8 text-center shadow-lg'>
          <h2 className='mb-2 text-2xl font-semibold text-gray-800'>
            Oops! Something went wrong while updating email.
            <br /> Please contact support
          </h2>
        </div>
      ) : (
        <div className='w-full max-w-md rounded-lg bg-white p-8 text-center shadow-lg'>
          {/* Success Icon */}
          <div className='mb-4 flex justify-center'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='h-12 w-12 text-green-400'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              <path
                stroke-linecap='round'
                stroke-linejoin='round'
                stroke-width='2'
                d='M5 13l4 4L19 7'
              />
            </svg>
          </div>

          <h2 className='mb-2 text-2xl font-semibold text-gray-800'>
            Email Verified Successfully
          </h2>
          <p className='mb-6 text-gray-600'>{message && message}</p>

          {isVerified && (
            <Link
              href='/agency/signin'
              className='inline-block bg-orange-600 px-4 py-2 font-medium text-white transition hover:bg-orange-600 rounded-28'
            >
              Go to Login
            </Link>
          )}
        </div>
      )}
    </div>
  )
}

export default EmailChangeConfirmation
