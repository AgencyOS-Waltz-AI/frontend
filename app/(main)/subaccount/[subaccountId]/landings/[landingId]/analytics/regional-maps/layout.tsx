import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Regional Map - Waltz AI',
  description: 'Regional Map'
}

export default function RegionalMappingLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className='flex h-full w-full flex-col items-center'>{children}</div>
  )
}
