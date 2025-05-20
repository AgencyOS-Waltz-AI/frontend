'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { ButtonSchadcnui } from '@/components/ui/ButtonSchadcnui'

const AddJourneyForm = () => {
  const [journeyName, setJourneyName] = useState('')
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    router.push('/crm/journey-builder')
  }

  return (
    <div className='flex h-full w-full flex-col md:flex-row'>
      {/* Left side with explanation and journey flow diagram */}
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

      {/* Right side with form */}
      <div className='flex w-full flex-col justify-center p-6 md:w-1/2 md:p-8'>
        <div className='mx-auto w-full max-w-md'>
          <h2 className='mb-4 text-lg font-medium md:mb-6 md:text-xl'>
            Journey details
          </h2>

          <form onSubmit={handleSubmit}>
            <div className='mb-6'>
              <label className='mb-2 block'>
                <div className='mb-1'>
                  <span className='text-gray-700'>
                    Give your journey a clear, memorable name.
                  </span>
                </div>
                <span className='text-sm text-gray-500'>
                  For example &quot;Summer onboarding&quot;, &quot;Win-back
                  30-day&quot;, &quot;Nurture B2B leads&quot;
                </span>
              </label>

              <div className='mt-4'>
                <label className='mb-2 block font-medium'>
                  Name journey <span className='text-red-500'>*</span>
                </label>
                <input
                  type='text'
                  value={journeyName}
                  onChange={e => setJourneyName(e.target.value)}
                  placeholder='New journey'
                  className='w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                  required
                />
              </div>
            </div>

            <div className='mt-8'>
              <ButtonSchadcnui
                type='submit'
                disabled={!journeyName.trim()}
                className='rounded-[48px] bg-[#2E6CFF] px-6 py-2 text-white hover:bg-blue-700'
              >
                Build Journey
              </ButtonSchadcnui>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AddJourneyForm
