'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ButtonSchadcnui } from '@/components/ui/ButtonSchadcnui'
import { useCreateJourney } from '@/hooks/useJourneys'
import LeftSection from './LeftSection'

const AddJourneyForm = () => {
  const [journeyName, setJourneyName] = useState('')
  const router = useRouter()
  const { mutate: createJourney, isLoading } = useCreateJourney()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    createJourney(journeyName.trim(), {
      onSuccess: (data) => {
        console.log('data of journey: ', data)
        router.push(`/crm/journey-builder/${data.id}`)
      },
      onError: error => {
        console.error('Failed to create journey:', error)
      }
    })
  }

  return (
    <div className='flex h-full w-full flex-col md:flex-row'>
      <LeftSection />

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
                disabled={!journeyName.trim() || isLoading}
                className='rounded-[48px] bg-[#2E6CFF] px-6 py-2 text-white hover:bg-blue-700'
              >
                {isLoading ? 'Creating...' : 'Build Journey'}
              </ButtonSchadcnui>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AddJourneyForm
