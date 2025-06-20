import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Connections - Waltz AI',
  description: 'Connections'
}

export default function ConnectionsLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className='flex h-full w-full flex-col items-center'>{children}</div>
  )
}
