import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Event Types - Waltz AI',
  description: 'Event Types'
}

export default function EventTypesLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className='flex h-full w-full flex-col items-center'>{children}</div>
  )
}
