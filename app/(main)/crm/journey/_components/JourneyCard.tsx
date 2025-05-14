import { Journey } from '../_components/types'
import JourneyStatusBadge from './JourneyStatusBadge'
import JourneyStats from './JourneyStats'
import JourneyActions from './JourneyActions'
import Image from 'next/image'

interface Props {
  journey: Journey
}

const JourneyCard = ({ journey }: Props) => {
  return (
    <div className='flex items-center justify-between rounded-[16px] border bg-white p-4 shadow-sm'>
      <div className='flex flex-col gap-2'>
        <p className='font-medium text-blue-600'>{journey.title}</p>
        <div className='flex items-center gap-1 text-sm text-gray-500'>
          <Image
            src='/images/journeyCalendar.svg'
            alt='Calendar'
            width={16}
            height={16}
          />
          <p>Start date {journey.startDate}</p>
        </div>
        <div>
          <JourneyStatusBadge status={journey.status} />
        </div>
      </div>
      <JourneyStats stats={journey.stats} />
      <JourneyActions />
    </div>
  )
}

export default JourneyCard
