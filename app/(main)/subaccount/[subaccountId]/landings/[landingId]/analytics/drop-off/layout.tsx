import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Drop Off Analysis - Waltz AI',
  description: 'Drop Off Analysis'
}

export default function DropOffLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className='flex h-full w-full flex-col items-center'>{children}</div>
  )
}
