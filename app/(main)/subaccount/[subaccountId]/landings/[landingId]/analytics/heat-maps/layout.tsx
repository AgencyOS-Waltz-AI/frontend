import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Heatmaps - Waltz AI',
  description: 'Heatmaps'
}

export default function HeatmapsLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className='flex h-full w-full flex-col items-center'>{children}</div>
  )
}
