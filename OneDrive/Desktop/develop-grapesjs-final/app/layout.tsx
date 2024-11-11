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

// app/layout.tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Script from 'next/script'
import React from 'react'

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
        {/* Matomo tracking script */}
        <Script id='matomo-script' strategy='afterInteractive'>
          {`
            var _paq = window._paq = window._paq || [];
            /* tracker methods like "setCustomDimension" should be called before "trackPageView" */
            _paq.push(['trackPageView']);
            _paq.push(['enableLinkTracking']);
            (function() {
              var u="https://dev.matomo.waltz-ai.com/";
              _paq.push(['setTrackerUrl', u+'matomo.php']);
              _paq.push(['setSiteId', '1']);
              var d=document, g=d.createElement('script'), s=d.getElementsByTagName('script')[0];
              g.async=true; g.src=u+'matomo.js'; s.parentNode.insertBefore(g,s);
            })();
          `}
        </Script>
      </head>
      <body className={`${inter.className} antialiased`}>
        <main className='h-full'>{children}</main>
      </body>
    </html>
  )
}
