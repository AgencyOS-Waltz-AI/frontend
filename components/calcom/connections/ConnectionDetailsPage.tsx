import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { IConnectionItem, IProps } from '../types/connection.ts'
import CONNECTIONS from './connectionsData.tsx'
import Button from '@/components/ui/Button.tsx'
import ImageSkeleton from '@/components/ui/ImageSkeleton.tsx'
import { ArrowLeft, CircleAlert } from 'lucide-react'

export default function ConnectionDetailsPage({ params }: IProps) {
  const { id } = params
  const router = useRouter()
  const [isConnected, setIsConnected] = useState(false)
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set())
  const [failedImages, setFailedImages] = useState<Set<number>>(new Set())

  const connection = CONNECTIONS.find((conn: IConnectionItem) => conn.id === id)

  const handleConnect = () => {
    setIsConnected(true)
  }

  const handleDisconnect = () => {
    setIsConnected(false)
  }

  const handleBack = () => {
    router.push('/cal/connections')
  }

  const handleImageLoad = (index: number) => {
    setLoadedImages(prev => new Set([...prev, index]))
  }

  const handleImageError = (index: number) => {
    setFailedImages(prev => new Set([...prev, index]))
  }

  // Connection not found state
  if (!connection) {
    return (
      <div className='flex h-[calc(100vh-66px)] flex-col overflow-hidden'>
        <div className='flex flex-1 items-center justify-center p-6'>
          <div className='max-w-md text-center'>
            <h2 className='mb-2 text-2xl font-bold text-gray-900'>
              Connection Not Found
            </h2>
            <p className='mb-6 text-gray-600'>
              The connection you&apos;re looking for doesn&apos;t exist or may
              have been removed.
            </p>
            <Button
              variant='primary'
              onClick={handleBack}
              className='rounded-full px-6 py-2 font-semibold'
            >
              Go Back
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className='flex h-[calc(100vh-66px)] flex-col overflow-hidden'>
      {/* Header with back button */}
      <div className='flex flex-shrink-0 items-center p-6 pb-4'>
        <Button
          variant='clear'
          onClick={handleBack}
          className='rounded-full p-1 hover:bg-gray-100'
          title='Back'
        >
          <ArrowLeft size={20} className='mr-1 h-4 w-4' />
        </Button>

        <span className='text-xl font-semibold'>Connections</span>
      </div>

      <div className='flex flex-1 flex-col gap-8 overflow-hidden px-6 pb-6 lg:flex-row'>
        {/* Images - Vertical scroll on large screens, horizontal scroll on small screens */}
        <div className='flex flex-1 flex-col'>
          {/* Desktop: Vertical scrolling container */}
          <div className='hidden h-fit flex-col gap-4 overflow-y-auto rounded-lg bg-[#EEEFF2] p-6 [-ms-overflow-style:none] [scrollbar-width:none] lg:flex [&::-webkit-scrollbar]:hidden'>
            {connection.screenshots.map((src: string, idx: number) => (
              <div key={idx} className='relative flex-shrink-0'>
                {/* Skeleton - shown while loading */}
                {!loadedImages.has(idx) && !failedImages.has(idx) && (
                  <ImageSkeleton />
                )}

                {/* Actual Image */}
                <img
                  src={src}
                  alt={`${connection.name} screenshot ${idx + 1}`}
                  className={`flex-shrink-0 rounded-lg transition-opacity duration-300 ${
                    loadedImages.has(idx)
                      ? 'opacity-100'
                      : 'absolute inset-0 opacity-0'
                  }`}
                  onLoad={() => handleImageLoad(idx)}
                  onError={() => handleImageError(idx)}
                />

                {/* Error state - shown if image fails to load */}
                {failedImages.has(idx) && (
                  <div className='flex aspect-video flex-shrink-0 items-center justify-center rounded-lg border bg-gray-100'>
                    <div className='text-center text-gray-500'>
                      <div className='mx-auto mb-2 h-8 w-8'>
                        <svg fill='currentColor' viewBox='0 0 20 20'>
                          <path
                            fillRule='evenodd'
                            d='M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zM9 12.5a1 1 0 100 2 1 1 0 000-2z'
                            clipRule='evenodd'
                          />
                        </svg>
                      </div>
                      <p className='text-xs'>Failed to load</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile: Horizontal scrolling container */}
          <div className='flex gap-4 overflow-x-auto rounded-lg bg-[#EEEFF2] p-6 [-ms-overflow-style:none] [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden'>
            {connection.screenshots.map((src: string, idx: number) => (
              <div key={idx} className='relative w-80 flex-shrink-0'>
                {/* Skeleton - shown while loading */}
                {!loadedImages.has(idx) && !failedImages.has(idx) && (
                  <ImageSkeleton />
                )}

                {/* Actual Image */}
                <img
                  src={src}
                  alt={`${connection.name} screenshot ${idx + 1}`}
                  className={`w-full flex-shrink-0 rounded-lg transition-opacity duration-300 ${
                    loadedImages.has(idx)
                      ? 'opacity-100'
                      : 'absolute inset-0 opacity-0'
                  }`}
                  onLoad={() => handleImageLoad(idx)}
                  onError={() => handleImageError(idx)}
                />

                {/* Error state - shown if image fails to load */}
                {failedImages.has(idx) && (
                  <div className='flex aspect-video w-full flex-shrink-0 items-center justify-center rounded-lg border bg-gray-100'>
                    <div className='text-center text-gray-500'>
                      <div className='mx-auto mb-2 h-8 w-8'>
                        <svg fill='currentColor' viewBox='0 0 20 20'>
                          <path
                            fillRule='evenodd'
                            d='M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zM9 12.5a1 1 0 100 2 1 1 0 000-2z'
                            clipRule='evenodd'
                          />
                        </svg>
                      </div>
                      <p className='text-xs'>Failed to load</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Details - Below images on mobile, right side on desktop */}
        <div className='flex max-w-none flex-1 flex-col overflow-hidden lg:max-w-md'>
          <div className='flex flex-col overflow-y-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>
            <div className='mb-6 flex items-center gap-4'>
              <div className='flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl'>
                {connection.icon}
              </div>
              <div>
                <h1 className='text-3xl font-bold text-gray-900'>
                  {connection.name}
                </h1>
              </div>
            </div>

            {/* Connect/Disconnect Button */}
            <div className='mb-6'>
              {isConnected ? (
                <div>
                  <Button
                    variant='secondary'
                    onClick={handleDisconnect}
                    className='rounded-full px-6 py-2 font-semibold transition-colors'
                  >
                    Disconnect
                  </Button>
                  {connection.id === 'google-meet' && (
                    <div className='mt-4 rounded-lg bg-blue-50 p-4'>
                      <div className='flex items-start gap-3'>
                        <div className='flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-500'>
                          <CircleAlert color='white' />
                        </div>
                        <div className='flex flex-col gap-2'>
                          <p className='font-semibold'>
                            Google Calendar is connected
                          </p>
                          <p className='text-sm'>
                            Google Meet requires a connected Google Calendar
                            account
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Button
                  variant='primary'
                  onClick={handleConnect}
                  className='flex w-auto items-center rounded-full px-6 py-2 text-sm font-semibold'
                >
                  Connect
                </Button>
              )}
            </div>

            <p className='mb-6 leading-relaxed text-gray-700'>
              {connection.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
