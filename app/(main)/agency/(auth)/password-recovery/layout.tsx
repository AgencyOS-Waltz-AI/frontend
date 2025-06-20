import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Password Recovery - Waltz AI',
  description: 'Password Recovery to Waltz AI'
}

export default function PasswordRecoveryLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className='flex h-full w-full flex-col items-center'>{children}</div>
  )
}
