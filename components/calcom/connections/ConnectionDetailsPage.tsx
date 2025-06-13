import { IConnectionItem, IProps } from '../types/connection.ts'
import CONNECTIONS from './connectionsData.tsx'
import Image from 'next/image'


export default function ConnectionDetailsPage({ params }: IProps) {
  const { id } = params

  const connection = CONNECTIONS.find((conn: IConnectionItem) => conn.id === id)

  if (!connection) return <div className='p-4 sm:p-8'>Connection not found</div>

  return (
    <div className='mx-auto flex w-full flex-col gap-6 p-4 sm:flex-row sm:gap-8 sm:p-6 lg:p-8'>
      {/* Left: Images */}
      <div className='flex flex-1 flex-col gap-4'>
        {connection.screenshots.map((src: string, idx: number) => (
          <Image
            key={idx}
            src={src}
            alt={`${connection.name} screenshot ${idx + 1}`}
            className='h-auto w-full rounded-lg border object-cover sm:max-h-[400px]'
          />
        ))}
      </div>
      {/* Right: Text and Buttons */}
      <div className='flex-1 space-y-4 sm:space-y-6'>
        <div className='flex items-center gap-3'>
          <div className='h-8 w-8 sm:h-10 sm:w-10'>{connection.icon}</div>
          <h1 className='text-xl font-bold sm:text-2xl lg:text-3xl'>
            {connection.name}
          </h1>
        </div>
        <p className='text-sm text-gray-600 sm:text-base lg:text-lg'>
          {connection.description}
        </p>
        <div className='space-y-2'>
          <div className='flex flex-col gap-1'>
            <strong className='text-sm sm:text-base'>Pricing:</strong>
            <span className='text-sm text-gray-600 sm:text-base'>
              {connection.pricing}
            </span>
          </div>
          <div className='flex flex-col gap-1'>
            <strong className='text-sm sm:text-base'>Contact:</strong>
            <div className='space-y-1'>
              <a
                href={connection.contact.website}
                target='_blank'
                rel='noopener noreferrer'
                className='block text-sm text-blue-600 hover:text-blue-800 hover:underline sm:text-base'
              >
                {connection.contact.website}
              </a>
              <a
                href={`mailto:${connection.contact.email}`}
                className='block text-sm text-blue-600 hover:text-blue-800 hover:underline sm:text-base'
              >
                {connection.contact.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
