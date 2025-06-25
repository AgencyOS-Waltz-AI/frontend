import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Profile - Waltz AI',
  description: 'User Profile'
}

export default function ProfileLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className='flex h-full w-full flex-col items-center'>{children}</div>
  )
}
