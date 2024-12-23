import { Info, Loader } from 'lucide-react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import Image from 'next/image'

const AnalyticsMap = ({
  type,
  name,
  identifier,
  iframes,
  isFetching,
  path,
  showExploreButton = true
}: {
  type: string
  name: string
  path: string
  identifier: string
  iframes: { [key: string]: string }
  isFetching: boolean
  showExploreButton?: boolean
}) => {
  const params = useParams()

  const getExploreLink = () => {
    const basePath = `/subaccount/${params.subaccountId}/landings/${params.landingId}/analytics`
    return `${basePath}/${path}`
  }

  return (
    <div className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
      <div className='border-slate-250 -mx-4 mb-4 flex items-center gap-2 border-b px-4 pb-4'>
        <div className='flex w-full items-center justify-between'>
          <div className='flex items-center'>
            <div className='mr-2 flex items-center gap-2'>
              <Image
                src={`/images/${type}.svg`}
                alt='Regional Map Icon'
                width={48}
                height={48}
                className='text-slate-600'
              />
              <h3 className='font-semibold capitalize text-slate-700'>
                {name}
              </h3>
            </div>
            <Info />
          </div>

          {showExploreButton && path && (
            <Link
              href={getExploreLink()}
              className='rounded-md px-4 py-2 text-blue-600 hover:bg-blue-50'
            >
              Explore
            </Link>
          )}
        </div>
      </div>
      <div className='aspect-video w-full overflow-hidden rounded-md border border-slate-200 bg-slate-50'>
        {isFetching ? (
          <div className='flex h-[100%] w-[100%] items-center justify-center'>
            <Loader className='animate-spin' />
          </div>
        ) : (
          <iframe
            src={iframes[identifier]}
            width='100%'
            height='100%'
            style={{ border: 0 }}
            allowFullScreen
            loading='lazy'
          ></iframe>
        )}
      </div>
    </div>
  )
}

export default AnalyticsMap
