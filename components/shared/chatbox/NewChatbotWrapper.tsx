'use client'

import { usePathname } from 'next/navigation'
import NewChatbot from '@/components/shared/chatbox/NewChatbot'
import { walterHandler } from '@/components/shared/chatbox/utils/walterHandler'

// Static paths to exclude
const EXCLUDED_STATIC_PATHS = [
  '/login',
  '/agency/signup',
  '/agency/signin',
  '/register',
  '/',
  '/forgot-password',
  '/crm/builder',
  '/builder',
  '/ai-design-center/generate-image'
]

// Path patterns to exclude (for dynamic routes)
const EXCLUDED_PATH_PATTERNS = [
  /^\/subaccount\/[^/]+\/landings\/[^/]+\/builder\/[^/]+$/,
  /^\/subaccount\/[^/]+\/landings\/[^/]+\/image-assets$/,
  /^\/crm\/builder\/[^/]+$/,
  /^\/crm\/journey-builder\/[^/]+$/,
  /^\/agency\/[^/]+\/pricing$/,
  /^\/agency\/[^/]+\/payment-checkout$/,
  /^\/agency\/[^/]+\/invite-members$/
]

export default function ChatbotWrapper({
  isOpen,
  setIsOpen
}: {
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
}) {
  const pathname = usePathname()

  // Check if current path should be excluded
  const shouldExclude = () => {
    // Check static paths
    if (EXCLUDED_STATIC_PATHS.includes(pathname)) {
      return true
    }

    // Check path patterns
    for (const pattern of EXCLUDED_PATH_PATTERNS) {
      if (pattern.test(pathname)) {
        // console.log(`'${pathname}' matches '${pattern}'`)
        return true
      }
    }

    return false
  }

  if (shouldExclude()) {
    return null
  }

  return (
    <NewChatbot
      flowHandler={walterHandler}
      config={{
        title: `Walter`,
        initialOpen: false,
        showNewMessage: true,
        showHistory: true
      }}
      isOpen={isOpen}
      setIsOpen={setIsOpen}
    />
  )
}
