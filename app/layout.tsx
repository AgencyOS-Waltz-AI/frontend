import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import React from 'react'
import ClientLayout from './client-layout'
import AuthSyncWrapper from '@/components/AuthSyncWrapper'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Waltz AI',
  description: 'Create your own website with Waltz AI website builder',
  icons: {
    icon: '/icon.svg',
    shortcut: '/favicon.ico',
    apple: '/icon.svg',
  }
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='en'>
      <head>
        {/* <link rel='icon' href='/favicon.ico' sizes='any' /> */}
        <meta name='viewport' content='width=device-width, initial-scale=1' />
      </head>
      <body className={`${inter.className} antialiased`}>
        <ClientLayout>
          <AuthSyncWrapper>
            <main className='min-h-screen'>{children}</main>
          </AuthSyncWrapper>
        </ClientLayout>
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
