// how to get landingId now:
'use client'

import { usePathname } from 'next/navigation'

export default function LandingId() {
  const pathname = usePathname()

  // Extract subaccountId from the pathname
  const landingId = pathname.split('/').pop() // Gets the last part of the URL, i.e., subaccountId

  return (
    <div>
      <h1>Hello World</h1>
      <p>landingId: {landingId}</p>
    </div>
  )
}
