import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Bookings - Waltz AI',
  description: 'Bookings'
}

export default function BookingsLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className='flex h-full w-full flex-col items-center'>{children}</div>
  )
}
