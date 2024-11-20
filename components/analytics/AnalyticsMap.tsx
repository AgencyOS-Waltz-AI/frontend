import { Info } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const AnalyticsMap = ({ type, name }: { type: string, name: string }) => {
  return (
    <div className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
      <div className='border-slate-250 -mx-4 mb-4 flex items-center gap-2 border-b px-4 pb-4'>
        <div className='flex items-center justify-between w-full' >
          <div className='flex items-center' >
            <div className='flex items-center gap-2 mr-2' >
              <Image
                src={`/images/${type}.svg`}
                alt='Regional Map Icon'
                width={48}
                height={48}
                className='text-slate-600'
              />
              <h3 className='font-semibold text-slate-700 capitalize'>{name}</h3>
            </div>
            <Info />
          </div>
          <Link href={"/"} className='text-menubar-selected-menu' >Explore</Link>
        </div>
      </div>
      <div className='aspect-video w-full overflow-hidden rounded-md border border-slate-200 bg-slate-50'>
        <iframe
          src='https://www.openstreetmap.org/export/embed.html?bbox=-180,-90,180,90&layer=mapnik'
          width='100%'
          height='100%'
          style={{ border: 0 }}
          allowFullScreen
          loading='lazy'
        ></iframe>
      </div>
    </div>
  )
}

export default AnalyticsMap
