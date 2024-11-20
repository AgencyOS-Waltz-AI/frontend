import AnalyticsHeader from '@/components/analytics/AnalyticsHeader'
import AnalyticsMap from '@/components/analytics/AnalyticsMap'
import { analyticsMapsTypes } from '@/utils/constants'

const Analytics = async () => {
  return (
    <div className='flex-1'>
      <AnalyticsHeader />

      <div className='grid grid-cols-2 gap-4 p-4'>
        {
          analyticsMapsTypes?.map(e => {
            return <AnalyticsMap type={e.type} key={e.id} name={e.name} />
          })
        }
      </div>
    </div>
  )
}

export default Analytics
