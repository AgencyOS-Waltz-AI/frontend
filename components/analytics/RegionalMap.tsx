import Image from 'next/image'

const RegionalMap = () => {
  return (
    <div className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
      <div className='border-slate-250 -mx-4 mb-4 flex items-center gap-2 border-b px-4 pb-4'>
        <Image
          src='/images/regionalmaps.svg'
          alt='Regional Map Icon'
          width={48}
          height={48}
          className='text-slate-600'
        />
        <h3 className='font-semibold text-slate-700'>Regional Maps</h3>
      </div>
      <div className='aspect-video w-full overflow-hidden rounded-md border border-slate-200 bg-slate-50'>
        <iframe
          src='https://www.openstreetmap.org/export/embed.html?bbox=-180,-90,180,90&layer=mapnik'
          width='100%'
          height='100%'
          frameBorder='0'
          style={{ border: 0 }}
          allowFullScreen
          loading='lazy'
        ></iframe>
      </div>
    </div>
  )
}

export default RegionalMap
