'use client'

import { useEffect, useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { CheckCircle, User, ArrowRight, Clock } from 'lucide-react'
import Button from '@/components/ui/Button'
import Image from 'next/image'
import logo from '@/public/images/waltzlogo.svg'

function WelcomeBackContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [countdown, setCountdown] = useState(5)
  const [email, setEmail] = useState('')
  const [redirectUrl, setRedirectUrl] = useState('')

  useEffect(() => {
    const emailParam = searchParams.get('email')
    const redirectParam = searchParams.get('redirect')
    
    // Also check OAuth cookie for additional context
    const checkOAuthCookie = () => {
      if (typeof window !== 'undefined') {
        const cookies = document.cookie.split(';')
        const oauthCookie = cookies.find(cookie => cookie.trim().startsWith('oauth_user_setup='))
        
        if (oauthCookie) {
          try {
            const cookieValue = oauthCookie.split('=')[1]
            const userData = JSON.parse(decodeURIComponent(cookieValue))
            
            if (userData.email && !emailParam) {
              setEmail(userData.email)
            }
            if (userData.dashboardUrl && !redirectParam) {
              setRedirectUrl(userData.dashboardUrl)
            }
          } catch (error) {
            console.error('Could not parse OAuth cookie:', error)
          }
        }
      }
    }
    
    checkOAuthCookie()
    
    if (emailParam) setEmail(emailParam)
    if (redirectParam) setRedirectUrl(redirectParam)
  }, [searchParams])

  // Handle countdown and redirect
  useEffect(() => {
    if (countdown <= 0) return

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          // Redirect immediately when reaching 0
          const finalRedirectUrl = searchParams.get('redirect') || redirectUrl
          setTimeout(() => {
            if (finalRedirectUrl) {
              router.push(finalRedirectUrl)
            } else {
              router.push('/agency')
            }
          }, 0)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [searchParams, redirectUrl, router])

  const handleContinue = () => {
    const finalRedirectUrl = searchParams.get('redirect') || redirectUrl
    if (finalRedirectUrl) {
      router.push(finalRedirectUrl)
    } else {
      router.push('/agency')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <Image
            src={logo}
            alt="Waltz AI"
            width={120}
            height={40}
            className="mx-auto mb-4"
          />
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          {/* Success Icon */}
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>

          {/* Title */}
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome Back!
          </h1>

          {/* Subtitle */}
          <p className="text-gray-600 mb-6">
            We found an existing account for <strong>{email}</strong>
          </p>

          {/* Message */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-start space-x-3">
              <User className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="text-left">
                <p className="text-sm text-blue-800 font-medium mb-1">
                  Account Found
                </p>
                <p className="text-sm text-blue-700">
                  You&apos;re all set! Welcome back to WaltzAI.
                </p>
              </div>
            </div>
          </div>

          {/* Auto-redirect notice */}
          <div className="text-sm text-gray-500 mb-6">
            Redirecting automatically in <span className="font-medium text-blue-600">{Math.max(0, countdown)}</span> seconds...
          </div>

          {/* Action Button */}
          <Button
            onClick={handleContinue}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
          >
            <span>Continue to Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </Button>

          {/* Additional info */}
          <p className="text-xs text-gray-400 mt-4">
            If this wasn&apos;t you, please contact support.
          </p>
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-sm text-gray-500">
            Secure authentication powered by Google
          </p>
        </div>
      </div>
    </div>
  )
}

export default function WelcomeBackPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">Loading...</div>
      </div>
    }>
      <WelcomeBackContent />
    </Suspense>
  )
} 