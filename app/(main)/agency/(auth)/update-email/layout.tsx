import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Update Email - Waltz AI',
  description: 'Update email to Waltz AI'
}

export default function EmailUpdateLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className='flex h-full w-full flex-col items-center'>{children}</div>
  )
}
