import Image from 'next/image'

const LeftSection = () => {
  return (
    <div className='flex w-full flex-col justify-center bg-[#D9E2EF] p-6 md:w-1/2 md:p-8'>
      <h1 className='mb-4 text-xl font-bold md:text-2xl'>Build journey</h1>
      <p className='mb-6 text-gray-600 md:mb-8'>
        Customer journeys are personalized automated workflows that launch as
        soon as your contacts meet the criteria you&apos;ve defined.
      </p>
      <div className='mt-4 md:mt-8'>
        <Image
          src='/images/journeyMain.png'
          alt='Journey Flow Diagram'
          width={500}
          height={400}
          className='w-full'
        />
      </div>
    </div>
  )
}

export default LeftSection
