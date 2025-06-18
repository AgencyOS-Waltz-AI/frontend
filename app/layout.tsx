import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import React from 'react'
import ConditionalToaster from '@/components/ui/conditional-toaster'
import UrlChecker from '@/components/shared/UrlChecker'
import { QueryProvider } from '@/providers/query/query-provider'
import { WebSocketProvider } from '@/context/websocket-context/WebSocketContext'
import ChatbotWrapper from '@/components/shared/chatbox/ChatbotWrapper'
import NewChatbotWrapper from '@/components/shared/chatbox/NewChatbotWrapper'
import { CreditsProvider } from '@/context/credits-context/Credits-context'
import { CookieConsentProvider } from '@/context/cookie-consent-context/CookieConsentContext'
import { CookieConsentWrapper } from '@/components/cookie-consent'
import { ChatbotProvider } from '@/context/chatbot-context/chatbotContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Waltz AI',
  description: 'Create your own website with Waltz AI website builder'
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='en'>
      <head>
        <link rel='icon' href='/favicon.ico' sizes='any' />
        <meta name='viewport' content='width=device-width, initial-scale=1' />
      </head>
      <body className={`${inter.className} antialiased`}>
        <ChatbotProvider>
          <CookieConsentProvider>
            <QueryProvider>
              <WebSocketProvider>
                <CreditsProvider>
                  <main className='min-h-screen'>{children}</main>
                  <ChatbotWrapper />
                  <ConditionalToaster />
                  <UrlChecker />
                  <CookieConsentWrapper />
                </CreditsProvider>
              </WebSocketProvider>
            </QueryProvider>
          </CookieConsentProvider>
        </ChatbotProvider>
      </body>
    </html>
  )
}

/* eslint-disable react/react-in-jsx-scope */
// import type { Metadata } from 'next'
// import { Inter } from 'next/font/google'
// import './globals.css'

// const inter = Inter({ subsets: ['latin'] })

// export const metadata: Metadata = {
//   title: 'Waltz AI',
//   description: 'Create you own website with Waltz AI website builder'
// }

// export default function RootLayout({
//   children
// }: Readonly<{
//   children: React.ReactNode
// }>) {
//   return (
//     <html lang='en'>
//       <body className={`${inter.className} antialiased`}>
//         {/* <main className='h-screeb'>{children}</main> */}
//         <main className='h-full'>{children}</main>
//       </body>
//     </html>
//   )
// }
