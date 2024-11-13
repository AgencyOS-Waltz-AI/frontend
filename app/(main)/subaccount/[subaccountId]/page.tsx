// how to get subaccount id now:
'use client'

import { usePathname } from 'next/navigation'

export default function SubAccountPage() {
  const pathname = usePathname()

  // Extract subaccountId from the pathname
  const subaccountId = pathname.split('/').pop() // Gets the last part of the URL, i.e., subaccountId

  return (
    <div>
      <h1>Hello World</h1>
      <p>SubAccount ID: {subaccountId}</p>
    </div>
  )
}
