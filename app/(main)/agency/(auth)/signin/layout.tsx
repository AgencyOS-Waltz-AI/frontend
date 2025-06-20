import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sign in - Waltz AI',
  description: 'Sign in to Waltz AI'
}

export default function SigninLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className='flex h-full w-full flex-col items-center'>{children}</div>
  )
}
