import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sign up - Waltz AI',
  description: 'Sign up to Waltz AI'
}

export default function SignupLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className='flex h-full w-full flex-col items-center'>{children}</div>
  )
}
