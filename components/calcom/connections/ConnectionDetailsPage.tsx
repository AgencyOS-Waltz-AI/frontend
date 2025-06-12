import { IConnectionItem, IProps } from '../types/connection.ts'
import CONNECTIONS from './connectionsData.tsx'

export default function ConnectionDetailsPage({ params }: IProps) {
  const { id } = params

  const connection = CONNECTIONS.find((conn: IConnectionItem) => conn.id === id)

  if (!connection) return <div className='p-8'>Connection not found</div>

  return (
    <div className='mx-auto flex w-full gap-8 p-6'>
      {/* Left: Images */}
      <div className='flex flex-1 flex-col gap-4'>
        {connection.screenshots.map((src: string, idx: number) => (
          <img
            key={idx}
            src={src}
            alt={`${connection.name} screenshot ${idx + 1}`}
            className='rounded-lg border'
          />
        ))}
      </div>
      {/* Right: Text and Buttons */}
      <div className='flex-1'>
        <div className='mb-4 flex items-center gap-3'>
          {connection.icon}
          <h1 className='text-2xl font-bold'>{connection.name}</h1>
        </div>
        <p className='mb-4'>{connection.description}</p>
        <div className='mb-4'>
          <strong>Pricing:</strong> {connection.pricing}
        </div>
        <div className='mb-4'>
          <strong>Contact:</strong>
          <div>
            <a
              href={connection.contact.website}
              target='_blank'
              rel='noopener noreferrer'
            >
              {connection.contact.website}
            </a>
          </div>
          <div>
            <a href={`mailto:${connection.contact.email}`}>
              {connection.contact.email}
            </a>
          </div>
        </div>
        {/* Add more buttons or info as needed */}
      </div>
    </div>
  )
}
