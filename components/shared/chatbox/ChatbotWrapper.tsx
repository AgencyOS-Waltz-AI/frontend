'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Chatbot from '@/components/shared/chatbox/Chatbot'
import { walterHandler } from '@/components/shared/chatbox/utils/walterHandler'
import { getUserData } from '@/app/(main)/agency/(auth)/helper'

// Static paths to exclude
const EXCLUDED_STATIC_PATHS = [
  '/login', 
  '/agency/signup', 
  '/agency/signin',
  '/register', 
  '/', 
  '/forgot-password',
  '/crm/builder'
]

// Path patterns to exclude (for dynamic routes)
const EXCLUDED_PATH_PATTERNS = [
  /^\/subaccount\/[^/]+\/landings\/[^/]+\/builder\/[^/]+$/,
  /^\/subaccount\/[^/]+\/landings\/[^/]+\/image-assets$/,
  /^\/crm\/builder\/[^/]+$/
]

export default function ChatbotWrapper() {
  const pathname = usePathname()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  // Check if current path should be excluded
  const shouldExclude = () => {
    // Check static paths
    if (EXCLUDED_STATIC_PATHS.includes(pathname)) {
      return true
    }
    
    // Check path patterns
    for (const pattern of EXCLUDED_PATH_PATTERNS) {
      if (pattern.test(pathname)) {
        return true
      }
    }
    
    return false
  }

  useEffect(() => {
    // Check authentication status
    const checkAuth = async () => {
      try {
        const user = getUserData()
        setIsAuthenticated(!!user)
      } catch (error) {
        console.error('Error checking auth:', error)
        setIsAuthenticated(false)
      } finally {
        setLoading(false)
      }
    }
    
    checkAuth()
  }, [pathname])

  // Don't render until we checked auth
  if (loading) return null

  // Don't render on excluded paths or when not authenticated
  console.log(shouldExclude(), '------------->')
  console.log(isAuthenticated, 'is Authenticated')
  if (shouldExclude() || !isAuthenticated) {
    return null
  }

  return <Chatbot 
  flowHandler={walterHandler} 
  config={{
    title: `Walter AI`,
    initialOpen: false,
    showNewMessage: true,
    showHistory: true
  }}
  />
}