import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Availibility - Waltz AI',
  description: 'Availability'
}

export default function AvailabilityLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className='flex h-full w-full flex-col items-center'>{children}</div>
  )
}
