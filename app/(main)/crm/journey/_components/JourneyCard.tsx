import { Journey } from '../_components/types'
import JourneyStatusBadge from './JourneyStatusBadge'
import JourneyStats from './JourneyStats'
import JourneyActions from './JourneyActions'
import Image from 'next/image'
import Link from 'next/link'
import { formatStartDate } from './helpers'

interface Props {
  journey: Journey
}

const JourneyCard = ({ journey }: Props) => {
  return (
    <div className='grid grid-cols-1 items-start gap-4 rounded-[16px] border bg-white p-4 shadow-sm md:grid-cols-4 md:items-center'>
      <div className='flex flex-col gap-2 break-words'>
        <p className='font-medium'>
          <Link
            href={`/crm/journey-builder/${journey.id}`}
            className='text-[#FE6434] hover:cursor-pointer hover:underline'
          >
            {journey.title}
          </Link>
        </p>
        <div className='flex flex-wrap items-start gap-1 text-sm text-gray-500'>
          {journey.startDate ? (
            <>
              <Image
                src='/images/journeyCalendar.svg'
                alt='Calendar'
                width={18}
                height={18}
              />
              <p className='whitespace-normal break-words'>
                Start date: {formatStartDate(journey.startDate)}
              </p>
            </>
          ) : (
            <p className='whitespace-normal break-words'>Journey Not Started</p>
          )}
        </div>
        <div className='flex flex-col items-start gap-3'>
          <div className='inline-block'>
            <JourneyStatusBadge status={journey.status} />
          </div>
          <div className='mt-4 md:hidden'>
            <JourneyActions
              journeyId={journey.id}
              journeyName={journey.title}
              status={journey.status}
            />
          </div>
        </div>
      </div>

      <div className='col-span-2 hidden justify-center md:flex'>
        <JourneyStats stats={journey.stats} />
      </div>

      <div className='hidden md:flex md:justify-end'>
        <JourneyActions
          journeyId={journey.id}
          journeyName={journey.title}
          status={journey.status}
        />
      </div>
    </div>
  )
}

export default JourneyCard
