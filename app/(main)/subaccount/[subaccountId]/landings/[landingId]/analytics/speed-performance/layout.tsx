import type { Metadata } from 'next'
import SpeedPerformanceLayoutWrapper from './layout-wrapper'

export const metadata: Metadata = {
  title: 'Speed Performance - Waltz AI',
  description: 'Speed performance'
}

const SpeedPerformanceLayout = () => {
  return <SpeedPerformanceLayoutWrapper />
}

export default SpeedPerformanceLayout
