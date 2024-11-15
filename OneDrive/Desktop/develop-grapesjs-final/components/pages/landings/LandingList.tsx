import { landingPreviews } from '@/utils/constants'
import Title from '@/components/ui/Title'
import LandingCard from './LandingCard'
import { ILandingPreview } from '@/types/projectTypes'
import { v4 as uuid } from 'uuid'

export default function LandingList() {
  return (
    <div className='mt-6'>
      <Title tag='h3' text='2 Landings' className='!text-lg font-semibold' />
      {/* <div className='mt-6 grid grid-cols-4 gap-6'> */}
      <div className='flex flex-wrap gap-6'>
        {landingPreviews.map((landing: ILandingPreview) => (
          <LandingCard
            key={uuid()}
            title={landing.title}
            updateDate={landing.updateDate}
            imageUrl={landing.imageUrl}
            subaccountId={landing.subaccountId}
            landingId={landing.landingId}
            landingPageId={landing.landingPageId}
          />
        ))}
      </div>
    </div>
  )
}
