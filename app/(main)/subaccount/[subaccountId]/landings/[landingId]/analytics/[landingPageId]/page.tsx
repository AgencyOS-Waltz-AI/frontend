import AnalyticsHeader from '@/components/analytics/AnalyticsHeader'
import RegionalMap from '@/components/analytics/RegionalMap'
import HeatMap from '@/components/analytics/HeatMap'

const Analytics = async () => {
  return (
    <div className='flex-1'>
      <AnalyticsHeader />

      <div className='grid grid-cols-2 gap-4 p-4'>
        <HeatMap />
        <RegionalMap />
      </div>
    </div>
  )
}

export default Analytics
